import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container-padded text-center">
        <h1 className="font-serif text-8xl md:text-9xl text-primary mb-4">404</h1>
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
          Page Not Found
        </h2>
        <p className="font-sans text-muted-foreground mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/">
          <Button variant="hero" size="lg">
            <Home className="mr-2" size={20} />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
