import { Calendar, BookOpen, Sparkles, Heart } from "lucide-react";

const services = [
  { day: "Sunday", name: "Worship Service", time: "8:00 AM", icon: Sparkles, desc: "Songs, prayer, communion & the Word." },
  { day: "Wednesday", name: "Mid-Week Bible Study", time: "5:00 PM", icon: BookOpen, desc: "Deeper study & fellowship." },
];

export const ServiceTimes = () => {
  return (
    <section className="relative py-24 md:py-28 bg-gradient-deep text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 30%, hsl(var(--primary-glow)) 0%, transparent 40%), radial-gradient(circle at 80% 70%, hsl(var(--accent)) 0%, transparent 35%)"
      }} />
      <div className="container relative">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4">
            <Calendar className="h-4 w-4" /> Service Times
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
            Come and worship with us.
          </h2>
          <p className="mt-4 text-white/70 text-lg">
            Our doors are open every week. Choose a time that works for you and join the family.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div
              key={s.name}
              className="group relative rounded-3xl glass p-7 hover:bg-white/[0.12] transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-7 right-7 h-12 w-12 rounded-2xl bg-accent/20 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-accent/90 mb-3">{s.day}</div>
              <h3 className="font-display text-xl font-semibold mb-1">{s.name}</h3>
              <div className="text-3xl font-display font-semibold text-white mt-3">{s.time}</div>
              <p className="text-sm text-white/65 mt-3 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTimes;
