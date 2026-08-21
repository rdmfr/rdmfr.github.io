import React from "react";
import "./App.css";
import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee, NoiseOverlay, CursorSpotlight } from "./components/Primitives";
import { About } from "./components/About";
import { TechStack } from "./components/TechStack";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { DigitalProducts } from "./components/DigitalProducts";
import { Experience } from "./components/Experience";
import { GitHubActivity } from "./components/GitHubActivity";
import { Teaching } from "./components/Teaching";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const MARQUEE = [
  "LARAVEL", "REACT.JS", "PYTHON", "REST API", "MYSQL", "TAILWIND CSS",
  "AUTOMATION", "DATA ANALYSIS", "PHP", "GIT / GITHUB", "DIGITAL PRODUCTS",
];

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
      <div className="App relative min-h-screen bg-[#090a0f] text-white antialiased">
        <NoiseOverlay />
        <CursorSpotlight />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Marquee items={MARQUEE} />
          <About />
          <TechStack />
          <Projects />
          <Services />
          <DigitalProducts />
          <Experience />
          <GitHubActivity />
          <Teaching />
          <Contact />
        </main>
        <Footer />
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0b0d15",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#e5e7eb",
            },
          }}
        />
      </div>
    </ReactLenis>
  );
}

export default App;
