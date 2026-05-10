import { Newspaper, ArrowUpRight, Calendar } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const news = [
  { tag: "Academics", date: "Aug 31, 2026", title: "CBSE Class X State-wise Top Results", source: "Sri Chaitanya Schools" },
  { tag: "Academics", date: "Aug 31, 2026", title: "NEET 2025 All India Top 100 Ranks", source: "Sri Chaitanya Schools" },
  { tag: "Admissions", date: "2026-2027", title: "Admissions open for the new academic year across the Sri Chaitanya network", source: "Sri Chaitanya Schools" },
];

export function News() {
  return (
    <section id="news" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <Reveal as="p" className="text-xs font-semibold text-primary uppercase tracking-[0.3em]">News & Announcements</Reveal>
            <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold">
              Latest school <span className="italic text-gradient-deep">updates</span>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <a href="https://srichaitanyaschool.net/" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:opacity-70 transition-opacity">All updates →</a>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {news.map((n, index) => (
            <Reveal key={n.title} delay={index * 120} variant="zoom">
              <article className="group rounded-2xl border border-border bg-card p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
                <div className="flex items-center justify-between text-xs gap-3">
                  <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground font-semibold uppercase tracking-wider">{n.tag}</span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground"><Calendar className="w-3 h-3" /> {n.date}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">{n.title}</h3>
                <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2"><Newspaper className="w-4 h-4" />{n.source}</span>
                  <ArrowUpRight className="w-4 h-4 text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
