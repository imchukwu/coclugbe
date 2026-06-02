import { useEffect, useState } from "react";
import { Menu, Cross } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { Link } from "react-router-dom";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/ministries", label: "Ministries" },
  { href: "/sermons", label: "Sermons" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-card-soft"
          : "bg-transparent",
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 rounded-xl bg-white shadow-elegant flex items-center justify-center overflow-hidden border border-border/50">
            <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
          </div>
          <div className="leading-tight">
            <div
              className={cn(
                "font-display text-lg font-semibold tracking-tight",
                scrolled ? "text-foreground" : "text-white",
              )}
            >
              Church of Christ
            </div>
            <div
              className={cn(
                "text-[11px] uppercase tracking-[0.25em]",
                scrolled ? "text-muted-foreground" : "text-white/70",
              )}
            >
              Lugbe · Abuja
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={cn(
                "text-sm font-medium transition-colors relative group",
                scrolled ? "text-foreground/80 hover:text-primary" : "text-white/85 hover:text-white",
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden md:inline-flex bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold rounded-full px-6"
          >
            <Link to="/contact#visit">Plan a Visit</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "lg:hidden rounded-full",
                  scrolled ? "text-foreground" : "text-white hover:bg-white/10 hover:text-white",
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] sm:w-96 bg-gradient-deep text-white border-l-0">
              <div className="mt-10 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    to={l.href}
                    className="text-lg font-display py-3 border-b border-white/10 hover:text-accent transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
                <Button
                  asChild
                  className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
                >
                  <Link to="/contact#visit">Plan a Visit</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
