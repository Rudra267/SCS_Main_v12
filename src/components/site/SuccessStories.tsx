import a1 from "@/assets/updatedImg/blog/2.png";
import a2 from "@/assets/updatedImg/blog/5.webp";
import a3 from "@/assets/updatedImg/blog/4.jpg";
import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const stories = [
  {
    img: a1,
    name: "Academics",
    rank: "AP SSC 2026",
    quote: "Sri Chaitanya's winning streak continues with standout board examination results and a culture of disciplined academic preparation.",
  },
  {
    img: a2,
    name: "Co-Curricular",
    rank: "NASA Design Competition",
    quote: "Students are encouraged to explore creativity, innovation, and broader opportunities beyond the classroom through meaningful competitions.",
  },
  {
    img: a3,
    name: "Sports",
    rank: "Campus Sports Achievements",
    quote: "Sports and physical activity remain an important part of school life, helping students build confidence, resilience, and teamwork.",
  },
];

export function SuccessStories() {
  return (
    <section id="achievements" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal as="p" className="text-xs font-semibold text-primary uppercase tracking-[0.3em]">Achievements</Reveal>
          <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold">
            What students achieve <span className="italic text-gradient-deep">here</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-3 text-muted-foreground">
            The old site highlights excellence across academics, co-curricular learning, and sports, reflecting the well-rounded culture Sri Chaitanya promotes.
          </Reveal>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {stories.map((s, index) => (
            <Reveal key={s.name} delay={index * 120} variant="zoom">
              <div className="relative rounded-2xl border border-border bg-card p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
                <img src={s.img} alt={s.name} loading="lazy" className="w-full h-48 rounded-2xl object-cover" />
                <div className="mt-5 flex gap-1 text-brand-cyan">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" style={{ color: "oklch(0.75 0.16 80)" }} />)}
                </div>
                <p className="mt-5 text-sm text-foreground/80 leading-relaxed">{s.quote}</p>
                <div className="mt-6 pt-5 border-t border-border flex items-center gap-4">
                  <div>
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="text-xs text-primary font-medium">{s.rank}</p>
                  </div>
                  <ArrowUpRight className="ml-auto w-4 h-4 text-primary" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
