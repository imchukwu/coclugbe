import { useEffect, useState, useCallback } from "react";
import { ArrowRight, PlayCircle, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

import heroSanctuary from "@/assets/hero-sanctuary.jpg";
import heroBible from "@/assets/hero-bible.jpg";
import heroWorship from "@/assets/hero-worship.jpg";

const slides = [
  {
    image: heroSanctuary,
    eyebrow: "Welcome Home",
    title: "A House of Faith.\nA Family of Hope.",
    subtitle: "Worship with the Church of Christ, Lugbe — where the gospel is taught with clarity and lived with love.",
  },
  {
    image: heroWorship,
    eyebrow: "Sunday Worship",
    title: "Lift Every Voice\nin Praise & Truth.",
    subtitle: "Join us this Sunday for inspired worship, biblical teaching and authentic community in the heart of Abuja.",
  },
  {
    image: heroBible,
    eyebrow: "Rooted in the Word",
    title: "Discover the Living\nWord of God.",
    subtitle: "Bible class, fellowship and discipleship — equipping every believer to walk boldly in Christ.",
  },
];

export const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-primary-deep text-white flex flex-col justify-center">
      {/* Background Decorative Grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none z-10"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100% / 1) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-20 pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-24">
            {/* Left Content */}
            <div className="w-full lg:w-1/2 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-6 animate-fade-in mx-auto lg:mx-0">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
                <span className="text-xs uppercase tracking-[0.25em] text-white/90">
                  {slides[current].eyebrow}
                </span>
              </div>

              <h1 className="font-display text-5xl md:text-7xl font-semibold leading-[1.02] text-balance whitespace-pre-line animate-fade-in-up">
                {slides[current].title}
              </h1>

              <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed animate-fade-in-up delay-100 mx-auto lg:mx-0">
                {slides[current].subtitle}
              </p>

              <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up delay-200 justify-center lg:justify-start">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold rounded-full px-8 h-14 text-base">
                  <a href="#visit">Plan Your Visit <ArrowRight className="ml-1 h-4 w-4" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white backdrop-blur-md">
                  <a href="#sermons"><PlayCircle className="h-5 w-5" /> Watch Sermons</a>
                </Button>
              </div>

              {/* Slide Indicators */}
              <div className="mt-12 flex gap-3 justify-center lg:justify-start">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => api?.scrollTo(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      i === current ? "w-12 bg-accent" : "w-6 bg-white/20 hover:bg-white/40",
                    )}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right Side 3D Carousel Concept */}
            <div className="w-full lg:w-1/2">
              <Carousel
                setApi={setApi}
                plugins={[Autoplay({ delay: 5000 })]}
                opts={{
                  align: "center",
                  loop: true,
                }}
                className="w-full max-w-2xl mx-auto"
              >
                <CarouselContent className="-ml-4">
                  {slides.map((slide, i) => (
                    <CarouselItem key={i} className="pl-4 basis-full sm:basis-[85%] md:basis-[75%] transition-all duration-700 ease-out" style={{
                      transform: `scale(${current === i ? 1 : 0.85})`,
                      opacity: current === i ? 1 : 0.4,
                    }}>
                      <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 group">
                        <img 
                          src={slide.image} 
                          alt={slide.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/80 via-transparent to-transparent opacity-60" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              {/* Info Card Overlay */}
              <div className="mt-12 lg:-mt-24 lg:ml-12 relative z-30 max-w-md mx-auto lg:mx-0">
                <div className="relative glass rounded-3xl p-8 shadow-elegant border border-white/15">
                  <div className="text-xs uppercase tracking-[0.25em] text-accent mb-4 font-bold">Worship Schedule</div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                        <Clock className="h-4 w-4 text-accent" />
                      </div>
                      <div>
                        <div className="text-xs text-white/50 uppercase tracking-wider">Sunday Morning</div>
                        <div className="font-semibold text-lg">8:00 AM Worship Service</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <Clock className="h-4 w-4 text-white/70" />
                      </div>
                      <div>
                        <div className="text-xs text-white/50 uppercase tracking-wider">Wednesday Night</div>
                        <div className="font-semibold text-lg">5:00 PM Bible Study</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <MapPin className="h-4 w-4 text-white/70" />
                      </div>
                      <div>
                        <div className="text-xs text-white/50 uppercase tracking-wider">Location</div>
                        <div className="font-medium leading-tight">By Berger Yard, Off Airport Road, Lugbe — Abuja</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scripture marquee bar */}
      <div className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-primary-deep/60 backdrop-blur-md py-4 overflow-hidden z-30">
        <div className="flex items-center gap-12 text-sm text-white/70 whitespace-nowrap animate-[shimmer_18s_linear_infinite]" style={{ backgroundSize: "200% 100%" }}>
          <span className="px-6">✦ &nbsp; "I am the way, the truth, and the life." — John 14:6</span>
          <span className="px-6">✦ &nbsp; "Where two or three are gathered in My name…" — Matthew 18:20</span>
          <span className="px-6">✦ &nbsp; "Let us hold fast the confession of our hope." — Hebrews 10:23</span>
          <span className="px-6">✦ &nbsp; "Be still, and know that I am God." — Psalm 46:10</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
