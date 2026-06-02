import heroSanctuary from "@/assets/hero-sanctuary.jpg";
import heroWorship from "@/assets/hero-worship.jpg";
import heroBible from "@/assets/hero-bible.jpg";
import ministerImage from "@/assets/minister.jpg";

export const Gallery = () => {
  const items = [
    { label: "Worship", className: "col-span-2 row-span-2", img: heroWorship },
    { label: "Baptism", className: "", img: heroSanctuary },
    { label: "Youth", className: "", img: ministerImage },
    { label: "Outreach", className: "col-span-2", img: heroBible },
    { label: "Fellowship", className: "", img: heroSanctuary },
    { label: "Bible Study", className: "", img: heroBible },
    { label: "Community", className: "col-span-2", img: heroWorship },
  ];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Moments</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mt-3 leading-tight">
            Glimpses of grace at work.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
          {items.map((it, i) => (
            <img
              key={i}
              src={it.img}
              alt={it.label}
              className={`rounded-2xl shadow-card-soft hover:shadow-elegant hover:scale-[1.02] transition-all duration-500 object-cover w-full h-full ${it.className}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
