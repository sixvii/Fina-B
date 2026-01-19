import { Sparkles, Clock, MapPin, Star } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Professional Products",
    description: "We use only high-end, skin-friendly products from trusted brands.",
  },
  {
    icon: Star,
    title: "Personalized Sessions",
    description: "Every look is tailored to your unique features and preferences.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    description: "We value your time and ensure punctual service always.",
  },
  {
    icon: MapPin,
    title: "Studio & Outdoor",
    description: "Choose between our elegant studio or outdoor convenience.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container-padded">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Why Choose Us
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference of professional artistry with a personal touch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 bg-background rounded-2xl card-shadow hover-lift text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
