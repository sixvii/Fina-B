import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Sessions", path: "/sessions" },
    { name: "Book", path: "/book" },
    { name: "Socials", path: "/socials" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navbar shadow-sm">
      <div className="container-padded flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="font-serif text-3xl font-bold text-foreground tracking-wide">
          Finax
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative font-sans text-sm font-medium tracking-wide transition-colors duration-300 ${
                isActive(link.path)
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Contact Icon */}
        <a
          href="tel:+2349032066315"
          className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          aria-label="Call us"
        >
          <Phone size={18} />
        </a>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border">
        <div className="container-padded flex items-center justify-center gap-6 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-medium tracking-wide transition-colors duration-300 ${
                isActive(link.path)
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
