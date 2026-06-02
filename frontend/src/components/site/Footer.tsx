import { Cross, Facebook, Instagram, Youtube, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary-deep text-white pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,hsl(var(--primary-glow)/0.25),transparent_50%)]" />
      <div className="container relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-white flex items-center justify-center shadow-gold overflow-hidden p-1.5">
                <img src="/logo.png" alt="Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <div className="font-display text-lg font-semibold">Church of Christ</div>
                <div className="text-[11px] uppercase tracking-[0.25em] text-white/60">Lugbe · Abuja</div>
              </div>
            </div>
            <p className="mt-6 text-white/65 leading-relaxed text-sm">
              A family of believers committed to the Word of God, authentic worship and reaching our city for Christ.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, Youtube, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-5">Explore</div>
            <ul className="space-y-3 text-white/75 text-sm">
              {["About", "Ministries", "Sermons", "Events", "Blog"].map((l) => (
                <li key={l}><Link to={`/${l.toLowerCase()}`} className="hover:text-accent transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-5">Service Times</div>
            <ul className="space-y-3 text-white/75 text-sm">
              <li>Sunday Worship · 8:00 AM</li>
              <li>Wednesday Bible Study · 5:00 PM</li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-5">Contact</div>
            <ul className="space-y-3 text-white/75 text-sm leading-relaxed">
              <li>By Berger Yard, Off Airport Road,<br />Lugbe — Abuja, Nigeria</li>
              <li>+234 800 000 0000</li>
              <li>hello@coclugbe.org</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Church of Christ, Lugbe. All rights reserved.</div>
          <div className="italic font-display">"To God be the glory, great things He has done."</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
