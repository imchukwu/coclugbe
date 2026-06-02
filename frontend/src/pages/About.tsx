import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Welcome from "@/components/site/Welcome";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">About Us</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Discover who we are and what we believe.</p>
        </div>
        <Welcome />
      </main>
      <Footer />
    </div>
  );
};

export default About;
