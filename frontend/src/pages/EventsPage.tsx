import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Events from "@/components/site/Events";

const EventsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">Upcoming Events</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Join us for fellowship and community outreach.</p>
        </div>
        <Events />
      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;
