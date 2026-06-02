import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Sermons from "@/components/site/Sermons";

const SermonsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">Sermons</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Listen to recent messages and grow in the Word.</p>
        </div>
        <Sermons />
      </main>
      <Footer />
    </div>
  );
};

export default SermonsPage;
