import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-white flex flex-col items-center justify-center mt-10">
      <div className="container-padded text-center z-10">
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 animate-fade-in">
          Enhancing Beauty.
          <br />
          Creating Confidence.
        </h1>
        <p className="font-sans text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Professional makeup artistry for your most important moments
        </p>
        <Link to="/book">
          <Button variant="default" size="xl" className="animate-scale-in text-[14px]" style={{ animationDelay: "0.4s" }}>
            Book an Appointment
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
