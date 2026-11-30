import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/sections/About";
import { Calculator } from "@/sections/Calculator";
import { Comparison } from "@/sections/Comparison";
import { FAQ } from "@/sections/FAQ";
import { FeaturesList } from "@/sections/FeaturesList";
import { FinalCTA } from "@/sections/FinalCTA";
import { Goodbye } from "@/sections/Goodbye";
import { Hero } from "@/sections/Hero";
import { Integrations } from "@/sections/Integrations";
import { Offers } from "@/sections/Offers";
import { Partners } from "@/sections/Partners";
import { Pricing } from "@/sections/Pricing";
import { Product } from "@/sections/Product";
import { Security } from "@/sections/Security";
import { Sectors } from "@/sections/Sectors";
import { Testimonials } from "@/sections/Testimonials";
import { WhyUs } from "@/sections/WhyUs";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Offers />
        <Product />
        <WhyUs />
        <Sectors />
        <Goodbye />
        <FeaturesList />
        <Integrations />
        <Comparison />
        <Calculator />
        <Security />
        <Pricing />
        <Testimonials />
        <Partners />
        <FAQ />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
