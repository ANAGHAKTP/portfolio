import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

// Dynamically import Contact component (Client Component) to reduce initial bundle size
const Contact = dynamic(() => import("@/components/Contact"), { ssr: true });

export default function Home() {
  return (
    <main className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-6 focus:left-6 focus:z-[100] bg-mustard text-black px-6 py-3 rounded-badge font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>

      {/* Background Animations */}
      <div className="fixed top-1/4 right-10 pointer-events-none opacity-10">
        <svg
          className="animate-spin-slow"
          height="100"
          viewBox="0 0 100 100"
          width="100"
        >
          <path
            d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
      <div className="fixed bottom-1/4 left-10 pointer-events-none opacity-10">
        <svg height="80" viewBox="0 0 100 100" width="80">
          <circle
            cx="50"
            cy="50"
            fill="none"
            r="40"
            stroke="currentColor"
            strokeDasharray="5,5"
            strokeWidth="2"
          ></circle>
        </svg>
      </div>
    </main>
  );
}
