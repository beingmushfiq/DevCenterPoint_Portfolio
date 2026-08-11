import Nav          from "@/components/navigation/Nav";
import Hero         from "@/components/hero/Hero";
import WhatWeBuild  from "@/components/whatwebuild/WhatWeBuild";
import Work         from "@/components/work/Work";
import About        from "@/components/about/About";
import Contact      from "@/components/contact/Contact";
import Footer       from "@/components/footer/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <>
      {/* Film grain noise — fixed overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Precision cursor — pointer-fine only */}
      <CustomCursor />

      {/* Navigation */}
      <Nav />

      {/* Page */}
      <main id="main-content">
        <Hero />
        <WhatWeBuild />
        <Work />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
