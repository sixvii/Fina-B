import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import heroBridal from "@/assets/hero-bridal.jpg";
import heroGlam from "@/assets/hero-glam.jpg";
import sessionEngagement from "@/assets/session-engagement.jpg";
import sessionParty from "@/assets/session-party.jpg";
import sessionPhotoshoot from "@/assets/session-photoshoot.jpg";

export interface Session {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const sessions: Session[] = [
  {
    id: "bridal",
    name: "Bridal Makeup",
    description: "Look absolutely stunning on your special day with our signature bridal glam.",
    price: 250,
    image: heroBridal,
  },
  {
    id: "engagement",
    name: "Engagement Makeup",
    description: "Romantic and elegant looks perfect for your engagement celebration.",
    price: 180,
    image: sessionEngagement,
  },
  {
    id: "party",
    name: "Party Glam",
    description: "Stand out at any event with our glamorous party makeup looks.",
    price: 120,
    image: sessionParty,
  },
  {
    id: "photoshoot",
    name: "Photoshoot Makeup",
    description: "Camera-ready makeup designed for stunning photography results.",
    price: 150,
    image: sessionPhotoshoot,
  },
  {
    id: "natural",
    name: "Everyday Natural Look",
    description: "Enhance your natural beauty with our soft, everyday makeup style.",
    price: 80,
    image: heroGlam,
  },
];

interface SessionCardProps {
  session: Session;
}

const SessionCard = ({ session }: SessionCardProps) => {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden card-shadow hover-lift">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={session.image}
          alt={session.name}
          className="w-full h-full object-cover img-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-xl text-foreground mb-2">
          {session.name}
        </h3>
        <p className="font-sans text-sm text-muted-foreground mb-4 line-clamp-2">
          {session.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl text-primary font-semibold">
            ${session.price}
          </span>
          <Link to={`/book?session=${session.id}`}>
            <Button variant="card" size="sm">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
