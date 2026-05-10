import g1 from "@/assets/updatedImg/imageSection/3.avif";
import g2 from "@/assets/updatedImg/imageSection/4.avif";
import g3 from "@/assets/updatedImg/imageSection/6.webp";
import g4 from "@/assets/updatedImg/imageSection/8.jfif";
import g5 from "@/assets/updatedImg/imageSection/9.webp";
import g6 from "@/assets/updatedImg/imageSection/11.jpeg";
import { Reveal } from "@/components/site/Reveal";

const imgs = [
  { src: g1, label: "Interactive Learning", span: "md:col-span-2 md:row-span-2" },
  { src: g2, label: "Classroom Focus" },
  { src: g3, label: "Campus Confidence" },
  { src: g4, label: "Student Participation", span: "md:col-span-2" },
  { src: g5, label: "School Activities" },
  { src: g6, label: "Modern Facilities" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <Reveal as="p" className="text-xs font-semibold text-primary uppercase tracking-[0.3em]">Gallery</Reveal>
            <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold">
              Life at <span className="italic text-gradient-deep">Sri Chaitanya</span>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <a href="https://srichaitanyaschool.net/" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:opacity-70 transition-opacity">View more on the official site →</a>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-4">
          {imgs.map((g, i) => (
            <Reveal key={i} delay={i * 90} variant="zoom" className={g.span ?? ""}>
              <div className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-card-hover transition-shadow h-full">
                <img src={g.src} alt={g.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 left-4 text-sm font-semibold text-white">{g.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
