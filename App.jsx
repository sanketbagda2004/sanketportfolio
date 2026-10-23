import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tools from "./components/Tools";
import About from "./components/About";
import Work from "./components/Work";
import WhatIDo from "./components/WhatIDo";
import AIProcess from "./components/AIProcess";
import DesignProcess from "./components/DesignProcess";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Tools />
        <About />
        <Work />
        <WhatIDo />
        <AIProcess />
        <DesignProcess />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
