import Navbar from "@/components/navigation/marketing/Navbar"
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Verification from "@/components/sections/verification";
import FAQ from "@/components/sections/FAQ";
import Subjects from "@/components/sections/Subjects";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <Features/>
        <Subjects/>
        <Verification/>
        <About/>
        <FAQ/>
        <CTA/>
        <Footer/>
      </main>
    </>
    
  );
}