import { MapPin, Phone, Mail, Send, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Contact = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-gradient-glow opacity-40 blur-3xl pointer-events-none" />
      <div className="container">
        <div id="visit" className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Visit Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 leading-tight">
              We'd love to meet you this Sunday.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              Whether it's your first time or you're looking for a church home — come as you are.
              Our family will welcome you warmly.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-card border border-border">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Our Location</div>
                  <div className="text-muted-foreground mt-1">By Berger Yard, Off Airport Road, Lugbe — Abuja, Nigeria</div>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-card border border-border">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Call</div>
                    <div className="text-muted-foreground text-sm mt-1">+234 800 000 0000</div>
                  </div>
                </div>
                <div className="flex items-start gap-5 p-5 rounded-2xl bg-gradient-card border border-border">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground text-sm mt-1">hello@coclugbe.org</div>
                  </div>
                </div>
              </div>
            </div>

            {isHome && (
              <div className="mt-10">
                <Button asChild className="rounded-full bg-primary hover:bg-primary/90 px-8 h-12 shadow-gold">
                  <Link to="/contact">More Contact Details <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative rounded-3xl bg-gradient-deep p-8 md:p-10 text-white shadow-elegant overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <h3 className="font-display text-2xl font-semibold mb-2">Send us a message</h3>
              <p className="text-white/70 text-sm mb-8">
                Have a prayer request or question? We'd love to hear from you.
              </p>

              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Full name" className="bg-white/10 border-white/15 text-white placeholder:text-white/50 h-12 rounded-xl" />
                  <Input type="email" placeholder="Email address" className="bg-white/10 border-white/15 text-white placeholder:text-white/50 h-12 rounded-xl" />
                </div>
                <Input placeholder="Subject" className="bg-white/10 border-white/15 text-white placeholder:text-white/50 h-12 rounded-xl" />
                <Textarea placeholder="Your message..." rows={5} className="bg-white/10 border-white/15 text-white placeholder:text-white/50 rounded-xl resize-none" />

                <Button className="w-full h-13 bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl shadow-gold h-12">
                  <Send className="h-4 w-4" /> Send Message
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
