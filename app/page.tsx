import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Photography from "@/components/Photography";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParallaxBackground from "@/components/ParallaxBackground";
export default function Home() {
  return (
    <>
      <ParallaxBackground />
      <Navbar />
      <main className="relative" style={{ zIndex: 1 }}>
        <Hero />
        <About />
        <Projects />
        <Photography />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
