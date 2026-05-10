import { useEffect, useRef, useState } from "react";
import { School, Map, Users, GraduationCap, Building2, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const stats = [
  { icon: Map, value: 22, suffix: "", label: "States" },
  { icon: Building2, value: 248, suffix: "", label: "Cities" },
  { icon: GraduationCap, value: 40, suffix: "+", label: "Years of legacy" },
  { icon: School, value: 950, suffix: "", label: "Schools" },
  { icon: Users, value: 950000, suffix: "+", label: "Students" },
  { icon: HeartHandshake, value: 1361738, suffix: "+", label: "Parents" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });

    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-24 bg-gradient-deep overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, var(--brand-cyan), transparent 40%), radial-gradient(circle at 80% 70%, var(--brand-mint), transparent 40%)" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 text-white">
          <Reveal as="p" className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--brand-mint)" }}>
            Our Reach
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold">
            A learning network that spans <span className="italic" style={{ color: "var(--brand-mint)" }}>India</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-4 text-white/70 max-w-3xl mx-auto">
            What began in 1986 has grown into one of Asia&apos;s largest educational groups, serving students and families through a strong academic and school support network.
          </Reveal>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {stats.map((s, index) => (
            <Reveal key={s.label} delay={index * 90} variant="zoom">
              <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-7 text-center hover:bg-white/10 transition-colors">
                <span className="inline-grid place-items-center w-12 h-12 rounded-xl bg-gradient-brand text-primary mb-3">
                  <s.icon className="w-6 h-6" />
                </span>
                <div className="font-display text-3xl md:text-5xl font-bold text-white">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/70">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
