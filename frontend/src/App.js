import React from "react";
import "./App.css";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { Toaster } from "sonner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TechLoop } from "./components/TechLoop";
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
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

const Page = () => (
  <div className="App relative min-h-screen bg-rice font-sans text-ink antialiased">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-rice"
    >
      Lewati ke konten
    </a>
    <Navbar />
    <main id="main" className="relative overflow-x-clip">
      <Hero />
      <TechLoop />
      <About />
      <TechStack />
      <Projects />
      <Services />
      <DigitalProducts />
      {/* 06 Experience + 07 GitHub berdampingan */}
      <div className="bg-paper py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-5 sm:px-6">
          <Experience />
          <GitHubActivity />
        </div>
      </div>
      <Teaching />
      <Contact />
    </main>
    <Footer />
    <FloatingWhatsApp />
    <Toaster
      theme="light"
      position="top-center"
      toastOptions={{
        style: { background: "#FBFBF6", border: "1px solid #DADCCB", color: "#20241F" },
      }}
    />
  </div>
);

function App() {
  const reduce = useReducedMotion();
  if (reduce) return <Page />;
  return (
    <ReactLenis root options={{ lerp: 0.12, smoothWheel: true }}>
      <Page />
    </ReactLenis>
  );
}

export default App;
