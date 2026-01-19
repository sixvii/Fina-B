import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook, MessageCircle, LucideIcon } from "lucide-react";

import studio1 from "@/assets/studio-1.jpg";
import studio2 from "@/assets/studio-2.jpg";
import studio3 from "@/assets/studio-3.jpg";
import heroBridal from "@/assets/hero-bridal.jpg";
import heroGlam from "@/assets/hero-glam.jpg";
import heroEditorial from "@/assets/hero-editorial.jpg";
import image1 from "@/assets/image1.jpeg";

// Replace one gallery slot with image1
const galleryImages = [studio1, studio2, studio3, heroBridal, heroGlam, image1];

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

interface SocialLink {
  name: string;
  icon: LucideIcon | React.FC;
  url: string;
  color: string;
}

const socialLinks: SocialLink[] = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com",
    color: "bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500",
  },
  {
    name: "TikTok",
    icon: TikTokIcon,
    url: "https://tiktok.com",
    color: "bg-black",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://facebook.com",
    color: "bg-blue-600",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    url: "https://wa.me/2349032066315",
    color: "bg-green-500",
  },
];

const Socials = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-20 bg-background">
        <div className="container-padded">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
              Connect With Us
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Follow me for daily makeup inspiration and transformations ✨
            </p>
          </div>

          {/* Gallery Section */}
          <section className="mb-20">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 text-center">
              Studio & Work Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-square rounded-xl overflow-hidden card-shadow animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full h-full object-cover img-zoom"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="mb-20">
            <div className="max-w-3xl mx-auto bg-card rounded-2xl p-8 md:p-12 card-shadow">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 text-center">
                About the Artist
              </h2>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0 card-shadow">
                  <img
                    src={studio2}
                    alt="Makeup Artist"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center md:text-left">
                  <p className="font-sans text-muted-foreground leading-relaxed mb-6">
                    I am a professional makeup artist passionate about enhancing natural beauty and creating looks that make every client feel confident and radiant. With experience across bridal, editorial, and special events, my goal is to deliver flawless results tailored to each individual.
                  </p>
                  <p className="font-sans text-muted-foreground leading-relaxed">
                    Every face tells a unique story, and I'm here to help you tell yours beautifully. Whether it's your wedding day, a photoshoot, or a special event, I bring creativity, precision, and care to every session.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Social Links Section */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 text-center">
              Follow & Connect
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`${social.color} rounded-xl p-6 text-center text-primary-foreground hover-lift transition-all duration-300`}>
                      <div className="flex justify-center mb-3">
                        <IconComponent size={32} />
                      </div>
                      <span className="font-sans text-sm font-medium">{social.name}</span>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Contact CTA */}
            <div className="text-center mt-12">
              <a href="https://wa.me/2349032066315" target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="xl">
                  <MessageCircle className="mr-2" />
                  Message on WhatsApp
                </Button>
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Socials;
