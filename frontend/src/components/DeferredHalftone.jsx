import React, { Suspense, lazy, useEffect, useRef, useState } from "react";

// Efek halftone (WebGL2) mengompilasi shader yang cukup berat. Supaya tidak memblokir
// halaman saat dimuat, komponen baru diunduh & dijalankan ketika fotonya hampir terlihat
// dan browser sedang senggang. Sebelum itu (atau tanpa WebGL2) yang tampil foto biasa.
const HalftoneReveal = lazy(() => import("./reactbits/HalftoneReveal"));

const whenIdle = (cb) =>
  "requestIdleCallback" in window ? window.requestIdleCallback(cb, { timeout: 1500 }) : window.setTimeout(cb, 200);
const cancelIdle = (id) =>
  "cancelIdleCallback" in window ? window.cancelIdleCallback(id) : window.clearTimeout(id);

export const DeferredHalftone = ({ src, width, height, ...props }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    let idle = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        idle = whenIdle(() => setActive(true));
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (idle !== null) cancelIdle(idle);
    };
  }, []);

  const fallback = (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );

  return (
    <div ref={ref} className="absolute inset-0">
      {active ? (
        <Suspense fallback={fallback}>
          <HalftoneReveal src={src} {...props}>
            {fallback}
          </HalftoneReveal>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};
