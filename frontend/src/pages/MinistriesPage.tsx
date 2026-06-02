import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Ministries from "@/components/site/Ministries";

const MinistriesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">Our Ministries</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Get involved and find your place to serve.</p>
        </div>
        <Ministries />
      </main>
      <Footer />
    </div>
  );
};

export default MinistriesPage;
