import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HeroCarousel from "@/components/HeroCarousel";
import VideoCarousel from "@/components/VideoCarousel";
import WhyChooseUs from "@/components/WhyChooseUs";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <HeroCarousel />
        <VideoCarousel />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
