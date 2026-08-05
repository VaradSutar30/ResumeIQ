import Navbar from "@/components/result/layout/Navbar";
import Hero from "@/components/hero/Hero";
import UploadSection from "@/components/upload/UploadSection";
import Features from "@/components/features/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F9FF]">
      <Navbar />

      <Hero />

      <section className="max-w-7xl mx-auto px-6">
        <UploadSection />
        <Features />
      </section>

      
    </main>
  );
}