import Navbar from "@/components/navigation/marketing/Navbar"
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";

export default function HomePage() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <Features/>
      </main>
    </>
    
  );
}