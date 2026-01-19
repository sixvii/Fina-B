import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionCard, { sessions } from "@/components/SessionCard";

const Sessions = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-20 bg-background">
        <div className="container-padded">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
              Our Sessions
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Choose from a range of professionally curated makeup sessions designed for every occasion. Each session is tailored to bring out your unique beauty.
            </p>
          </div>

          {/* Sessions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessions.map((session, index) => (
              <div
                key={session.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SessionCard session={session} />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Sessions;
