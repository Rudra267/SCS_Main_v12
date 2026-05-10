import studentLife from "@/assets/updatedImg/imageSection/12.jfif";
import digitalLearning from "@/assets/updatedImg/imageSection/1.webp";
import modernCampus from "@/assets/updatedImg/imageSection/11.jpeg";
import { Reveal } from "@/components/site/Reveal";

const items = [
  {
    img: digitalLearning,
    title: "Digital Learning",
    desc: "Technology-driven classrooms help students learn in an interactive and engaging way.",
  },
  {
    img: modernCampus,
    title: "Modern Campus",
    desc: "State-of-the-art infrastructure, disciplined spaces, and student-first academic environments.",
  },
  {
    img: studentLife,
    title: "Student Life",
    desc: "A stress-free environment with room for academics, values, co-curricular growth, and confidence building.",
  },
];

export function Banners() {
  return (
    <section id="facilities" className="py-20 bg-gradient-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        {items.map((b, index) => (
          <Reveal key={b.title} delay={index * 120} variant="zoom">
            <div className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-card-hover transition-shadow aspect-[4/3]">
              <img src={b.img} alt={b.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-display text-xl font-bold">{b.title}</h3>
                <p className="text-sm opacity-90 mt-1">{b.desc}</p>
                <div className="mt-3 h-1 w-12 rounded-full bg-gradient-brand group-hover:w-24 transition-all" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
