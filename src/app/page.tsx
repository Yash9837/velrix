import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import DashboardPreview from "@/components/DashboardPreview";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Results from "@/components/Results";
import Integrations from "@/components/Integrations";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <Features />
        <DashboardPreview />
        <HowItWorks />
        <Pricing />
        <Results />
        <Integrations />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
