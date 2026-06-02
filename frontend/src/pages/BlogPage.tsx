import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Blog from "@/components/site/Blog";

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-32 pb-24 bg-gradient-deep text-white text-center">
          <h1 className="font-display text-5xl font-semibold">Blog & Articles</h1>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Read our latest thoughts, devotionals, and news.</p>
        </div>
        <Blog />
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
