import { BookOpen, Landmark, Leaf, CheckCircle2 } from "lucide-react";
import campus from "@/assets/updatedImg/imageSection/10.jpeg";
import { Reveal } from "@/components/site/Reveal";

const features = [
  { icon: BookOpen, title: "Who We Are", desc: "A blend of world-class curricula and contemporary teaching methodologies designed for future-ready learners." },
  { icon: Landmark, title: "Vision & Mission", desc: "Students are prepared for competitive excellence while developing a global perspective and strong character." },
  { icon: Leaf, title: "Student-Centred Growth", desc: "Every child is encouraged to grow intellectually, physically, and personally in a balanced school environment." },
];

const points = ["Morals", "Values", "Ethics", "Problem-solving techniques", "Positive attitude"];

export function About() {
  return (
    <section id="about" className="py-24 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative" variant="right">
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-card-hover">
            <img src={campus} alt="Sri Chaitanya campus" loading="lazy" className="w-full h-[480px] object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-5 shadow-card-hover border border-border max-w-[220px]">
            <div className="font-display text-3xl font-bold text-gradient-deep">40+</div>
            <p className="text-sm text-muted-foreground mt-1">Years of educational excellence and growth</p>
          </div>
        </Reveal>

        <div>
          <Reveal as="p" className="text-xs font-semibold text-primary uppercase tracking-[0.3em]">About Us</Reveal>
          <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight">
            Empowering young minds since <span className="italic text-gradient-deep">1986</span>
          </Reveal>
          <Reveal as="p" delay={160} className="mt-5 text-muted-foreground leading-relaxed">
            The world today is a global village, and Sri Chaitanya Schools moves with the times by combining academic rigor with contemporary learning methods. Our goal is to help students become knowledgeable, disciplined, and confident young people ready for the next stage of life.
          </Reveal>
          <Reveal as="p" delay={220} className="mt-4 text-muted-foreground leading-relaxed">
            The school&apos;s mission focuses on holistic development and giving every child a competitive edge through an extensive curriculum, modern instruction, and a culture that values integrity, resilience, and continuous improvement.
          </Reveal>

          <ul className="mt-6 grid grid-cols-2 gap-3">
            {points.map((p, index) => (
              <Reveal key={p} as="li" delay={index * 70} className="flex items-center gap-2 text-sm text-foreground/80">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> {p}
              </Reveal>
            ))}
          </ul>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {features.map((f, index) => (
              <Reveal key={f.title} delay={index * 110} variant="zoom">
                <div className="rounded-xl border border-border bg-card p-4 hover:shadow-card transition-shadow">
                  <span className="inline-grid place-items-center w-10 h-10 rounded-lg bg-accent text-accent-foreground">
                    <f.icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-3 font-semibold text-sm">{f.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
