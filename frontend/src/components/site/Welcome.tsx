import { Heart, BookOpen, Users, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroSanctuary from "@/assets/hero-sanctuary.jpg";
import heroWorship from "@/assets/hero-worship.jpg";
import heroBible from "@/assets/hero-bible.jpg";
import minister from "@/assets/minister.jpg";

const pillars = [
  { icon: BookOpen, title: "Biblical Teaching", text: "Sound, Christ-centered exposition of Scripture every week." },
  { icon: Heart, title: "Authentic Worship", text: "A reverent, joyful environment to encounter God together." },
  { icon: Users, title: "Genuine Community", text: "A family that grows, serves and walks with one another." },
];

export const Welcome = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <section id="about" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 h-[400px] w-[400px] bg-gradient-glow opacity-50 blur-3xl pointer-events-none" />
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 h-32 w-32 rounded-full bg-accent-soft blur-2xl" />
            <div className="relative grid grid-cols-6 grid-rows-6 gap-4 h-[520px]">
              <img src={heroSanctuary} alt="Sanctuary" className="col-span-4 row-span-4 rounded-3xl shadow-elegant object-cover w-full h-full" />
              <img src={heroWorship} alt="Worship" className="col-span-2 row-span-3 col-start-5 rounded-3xl shadow-card-soft object-cover w-full h-full" />
              <img src={minister} alt="Fellowship" className="col-span-3 row-span-2 row-start-5 rounded-3xl shadow-card-soft object-cover w-full h-full" />
              <img src={heroBible} alt="Bible" className="col-span-3 row-span-3 col-start-4 row-start-4 rounded-3xl shadow-card-soft object-cover w-full h-full" />
            </div>
          </div>

          <div>
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">
              Welcome to our Family
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight text-balance">
              A community devoted to <span className="text-primary">Christ</span>, the Word, and one another.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              The Church of Christ in Lugbe is a vibrant family of believers in the heart of Abuja.
              We exist to glorify God, grow disciples and reach our city with the everlasting gospel
              of Jesus Christ. Whether you're seeking truth, looking for community, or simply curious —
              you are warmly welcome here.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-5">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="group relative rounded-2xl bg-gradient-card p-6 border border-border hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 shadow-card-soft"
                >
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>

            {isHome && (
              <div className="mt-10">
                <Button asChild className="rounded-full bg-primary hover:bg-primary/90 px-7 h-12 shadow-gold">
                  <Link to="/about">Read More About Us <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
