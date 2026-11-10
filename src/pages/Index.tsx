import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import Experience from "@/components/site/Experience";
import Skills from "@/components/site/Skills";
import Certifications from "@/components/site/Certifications";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <a
      href="#work"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
    >
      Skip to content
    </a>
    <Navbar />
    <main>
      <Hero />
      <Work />
      <Experience />
      <Skills />
      <Certifications />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
