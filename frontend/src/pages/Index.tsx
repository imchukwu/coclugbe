import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Welcome from "@/components/site/Welcome";
import ServiceTimes from "@/components/site/ServiceTimes";
import Ministries from "@/components/site/Ministries";
import Sermons from "@/components/site/Sermons";
import Events from "@/components/site/Events";
import Minister from "@/components/site/Minister";
import Gallery from "@/components/site/Gallery";
import Blog from "@/components/site/Blog";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <ServiceTimes />
        <Ministries />
        <Sermons />
        <Events />
        <Minister />
        <Gallery />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
