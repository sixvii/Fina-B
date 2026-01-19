import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import { Calendar } from "lucide-react";

const Book = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-20 bg-background">
        <div className="container-padded">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
                Book a Session
              </h1>
              <p className="font-sans text-lg text-muted-foreground leading-relaxed">
                Book your makeup session in just a few steps. Fill out the form below and we'll get back to you shortly to confirm your appointment.
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-card rounded-2xl p-8 md:p-10 card-shadow">
              <BookingForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Book;
