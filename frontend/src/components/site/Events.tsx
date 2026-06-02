import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const events = [
  { day: "10", month: "May", title: "Mother's Day Celebration", time: "10:00 AM", place: "Main Auditorium", tag: "Special Service" },
  { day: "23", month: "May", title: "Youth Leadership Summit", time: "9:00 AM – 4:00 PM", place: "Lugbe Campus", tag: "Youth" },
  { day: "07", month: "Jun", title: "Community Outreach — Lugbe", time: "8:00 AM", place: "Berger Yard Roundabout", tag: "Evangelism" },
  { day: "21", month: "Jun", title: "Family & Marriage Seminar", time: "10:00 AM", place: "Fellowship Hall", tag: "Family" },
];

export const Events = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <section id="events" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Upcoming Events</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 leading-tight">
              Life happens together.
            </h2>
          </div>
          {isHome && (
            <Button asChild variant="outline" className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground self-start md:self-auto">
              <Link to="/events">Full Calendar <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {events.map((e) => (
            <article
              key={e.title}
              className="group flex gap-6 rounded-3xl bg-gradient-card border border-border p-6 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500"
            >
              <div className="shrink-0 w-24 h-28 rounded-2xl bg-gradient-hero text-primary-foreground flex flex-col items-center justify-center shadow-card-soft">
                <div className="text-xs uppercase tracking-widest text-accent">{e.month}</div>
                <div className="font-display text-4xl font-semibold leading-none mt-1">{e.day}</div>
              </div>
              <div className="flex-1 min-w-0">
                <span className="inline-block text-[10px] uppercase tracking-[0.2em] bg-accent-soft text-accent-foreground px-2.5 py-1 rounded-full font-semibold">
                  {e.tag}
                </span>
                <h3 className="font-display text-xl font-semibold mt-3 group-hover:text-primary transition-colors">
                  {e.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> {e.time}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {e.place}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
