import { MotionConfig } from "motion/react";
import About from "./components/About";
import Activities from "./components/Activities";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Testimonials from "./components/Testimonials";
import Toolkit from "./components/Toolkit";
import Work from "./components/Work";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-bg"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        {/* <About /> */}
        <Work />
        <Experience />
        <Toolkit />
        <Education />
        <Activities />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
