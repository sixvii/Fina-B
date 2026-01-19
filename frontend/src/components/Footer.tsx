import { Link } from "react-router-dom";
import { Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container-padded py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-3xl font-bold">Finax</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Enhancing beauty, creating confidence. Professional makeup artistry for every occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "Sessions", path: "/sessions" },
                { name: "Book", path: "/book" },
                { name: "Socials", path: "/socials" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-semibold">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Phone size={16} />
                <a href="tel:+2349032066315" className="hover:opacity-100 transition-opacity">
                  +234 903 206 6315
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm opacity-80">
                <Mail size={16} />
                <a href="mailto:hello@finax.com" className="hover:opacity-100 transition-opacity">
                  hello@finax.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm opacity-80">
                <MapPin size={16} className="mt-0.5" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-semibold">Follow Us</h4>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-footer-foreground/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-footer-foreground/20 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-footer-foreground/10 hover:bg-footer-foreground/20 transition-colors duration-300"
                aria-label="TikTok"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-footer-foreground/20 text-center">
          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} Finax Makeup Artistry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
