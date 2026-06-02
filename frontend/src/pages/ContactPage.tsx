import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Contact from "@/components/site/Contact";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">Contact Us</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">We'd love to hear from you. Reach out today.</p>
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
