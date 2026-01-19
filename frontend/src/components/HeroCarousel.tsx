import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import heroBridal from "@/assets/hero-bridal.jpg";
import heroGlam from "@/assets/hero-glam.jpg";
import heroEditorial from "@/assets/hero-editorial.jpg";
import image1 from "@/assets/image1.jpeg";

const images = [heroBridal, heroGlam, heroEditorial, image1];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (images.length - 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (direction === "left") {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    } else {
      setCurrentIndex((prev) => Math.min(prev + 1, images.length - 1));
    }
  };

  // Calculate transform based on screen size
  const getTransform = () => {
    // Mobile: 100% width per item, Desktop: 50% width per item
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return `translateX(-${currentIndex * 100}%)`;
    }
    return `translateX(-${currentIndex * (50 + 12)}%)`;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container-padded">
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => handleScroll("left")}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-4 -translate-x-2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card shadow-lg flex items-center justify-center text-foreground hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous images"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>

          <button
            onClick={() => handleScroll("right")}
            disabled={currentIndex >= images.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card shadow-lg flex items-center justify-center text-foreground hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next images"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              ref={containerRef}
              className="flex transition-transform duration-500 ease-out gap-0 md:gap-6"
              style={{
                transform: getTransform(),
              }}
            >
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-full md:w-[calc(50%-12px)] aspect-[3/4] md:aspect-video rounded-xl overflow-hidden card-shadow"
                >
                  <img
                    src={image}
                    alt={`Makeup look ${index + 1}`}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary w-6" : "bg-muted hover:bg-muted-foreground"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
