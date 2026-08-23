import os
import re
import time
import ipaddress
import logging
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from pathlib import Path
from datetime import datetime, timezone
from typing import List, Optional

import httpx
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# ------------------------- Email (Emergent managed Resend) -------------------------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "RDMFR Portfolio")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL")
GITHUB_USERNAME = os.environ.get("GITHUB_USERNAME", "Rdmfr")

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to:
        payload["contact_email"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=30) as c:
            resp = await c.post(f"{EMAIL_BASE_URL}/api/v1/email/send",
                                headers={"X-Email-Key": EMAIL_KEY}, json=payload)
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Failed to send email")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send email")


# ------------------------- Models -------------------------
class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=1, max_length=80)
    message: str = Field(min_length=1, max_length=4000)


class ContactRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------------- Routes -------------------------
@api_router.get("/")
async def root():
    return {"message": "RDMFR Portfolio API"}


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    record = ContactRecord(**payload.model_dump())
    await db.contacts.insert_one(record.model_dump())

    safe_name = escape(record.name)
    safe_email = escape(record.email)
    safe_subject = escape(record.subject)
    safe_message = escape(record.message).replace("\n", "<br/>")
    html = (
        '<table role="presentation" width="100%" style="background:#0a0c14;padding:24px">'
        '<tr><td style="max-width:560px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;color:#e5e7eb">'
        '<h2 style="color:#818cf8;margin:0 0 16px">New Portfolio Inquiry</h2>'
        f'<p style="margin:4px 0"><strong>Nama:</strong> {safe_name}</p>'
        f'<p style="margin:4px 0"><strong>Email:</strong> {safe_email}</p>'
        f'<p style="margin:4px 0"><strong>Keperluan:</strong> {safe_subject}</p>'
        f'<div style="margin-top:16px;padding:16px;background:#111524;border-radius:8px;'
        f'border:1px solid #262b3d">{safe_message}</div>'
        '<p style="font-size:12px;color:#6b7280;margin-top:24px">Sent from the RDMFR portfolio '
        'contact form. Reply directly to reach the sender.</p>'
        '</td></tr></table>'
    )
    email_id = None
    try:
        email_id = await send_email(
            to=OWNER_EMAIL,
            subject=f"[Portfolio] {record.subject} — {record.name}",
            html=html,
            reply_to=record.email,
        )
    except HTTPException:
        # Submission is stored even if the email delivery fails.
        return {"status": "stored", "id": record.id, "emailed": False}
    return {"status": "success", "id": record.id, "emailed": True, "email_id": email_id}


# GitHub telemetry with a light in-memory cache
_gh_cache = {"data": None, "ts": 0}
_GH_TTL = 900


@api_router.get("/github")
async def github_activity():
    now = time.time()
    if _gh_cache["data"] and now - _gh_cache["ts"] < _GH_TTL:
        return _gh_cache["data"]

    headers = {"Accept": "application/vnd.github+json", "User-Agent": "rdmfr-portfolio"}
    try:
        async with httpx.AsyncClient(timeout=15) as c:
            u = await c.get(f"https://api.github.com/users/{GITHUB_USERNAME}", headers=headers)
            r = await c.get(
                f"https://api.github.com/users/{GITHUB_USERNAME}/repos",
                params={"sort": "pushed", "per_page": 100}, headers=headers,
            )
        u.raise_for_status()
        r.raise_for_status()
        user = u.json()
        repos = r.json()
    except Exception as e:
        logger.error(f"GitHub fetch error: {e}")
        if _gh_cache["data"]:
            return _gh_cache["data"]
        raise HTTPException(status_code=502, detail="Unable to reach GitHub")

    total_stars = sum(rp.get("stargazers_count", 0) for rp in repos)
    top = sorted(
        [rp for rp in repos if not rp.get("fork")],
        key=lambda x: (x.get("pushed_at") or ""), reverse=True,
    )[:6]
    result = {
        "profile": {
            "login": user.get("login"),
            "name": user.get("name"),
            "avatar_url": user.get("avatar_url"),
            "html_url": user.get("html_url"),
            "bio": user.get("bio"),
            "public_repos": user.get("public_repos", 0),
            "followers": user.get("followers", 0),
            "following": user.get("following", 0),
        },
        "stats": {"total_stars": total_stars, "repo_count": len(repos)},
        "repos": [
            {
                "name": rp.get("name"),
                "description": rp.get("description"),
                "html_url": rp.get("html_url"),
                "language": rp.get("language"),
                "stars": rp.get("stargazers_count", 0),
                "forks": rp.get("forks_count", 0),
                "pushed_at": rp.get("pushed_at"),
                "topics": rp.get("topics", []),
            }
            for rp in top
        ],
    }
    _gh_cache["data"] = result
    _gh_cache["ts"] = now
    return result


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
