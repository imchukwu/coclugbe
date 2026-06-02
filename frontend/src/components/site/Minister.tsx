import { Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import ministerImage from "@/assets/minister.jpg";

export const Minister = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-6 -left-6 h-full w-full rounded-[2rem] bg-gradient-gold opacity-30 blur-2xl" />
            <div className="relative">
              <img src={ministerImage} alt="Minister" className="aspect-[4/5] rounded-[2rem] shadow-elegant object-cover w-full h-full" />
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-5 shadow-elegant border border-border max-w-[220px]">
                <div className="font-display text-2xl font-semibold text-primary">15+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                  Years in Ministry
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Meet our Minister</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 leading-tight">
              Bro. Rupert Kukwa
            </h2>
            <div className="text-primary font-medium mt-2">Lead Evangelist & Bible Teacher</div>

            <div className="relative mt-8 pl-8">
              <Quote className="absolute -left-2 top-0 h-10 w-10 text-accent/40" />
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                "Our calling is simple — to preach Christ crucified, to feed the flock with the
                pure word, and to send out laborers into the harvest. There is no greater joy."
              </p>
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              Bro. Rupert Kukwa has faithfully served the Church of Christ for over 15 years across Nigeria.
              Passionate about expository preaching, discipleship and evangelism, he leads our family
              with humility, vision and unwavering devotion to the Word of God.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button className="rounded-full bg-primary hover:bg-primary/90 px-7 h-12">
                Read Full Bio
              </Button>
              <Button variant="outline" className="rounded-full px-7 h-12 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground">
                Listen to Sermons
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Minister;
