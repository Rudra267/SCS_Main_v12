import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Banners } from "@/components/site/Banners";
import { Stats } from "@/components/site/Stats";
import { SchoolSearch } from "@/components/site/SchoolSearch";
import { About } from "@/components/site/About";
import { SuccessStories } from "@/components/site/SuccessStories";
import { Gallery } from "@/components/site/Gallery";
import { News } from "@/components/site/News";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sri Chaitanya Schools | Admissions Open 2026-2027" },
      { name: "description", content: "Sri Chaitanya Schools blends academic excellence, holistic development, modern facilities, and a strong campus network across India. Admissions are open for 2026-2027." },
      { property: "og:title", content: "Sri Chaitanya Schools | Inspiring Minds, Building Character, Shaping Futures" },
      { property: "og:description", content: "Explore Sri Chaitanya Schools, our mission, student life, facilities, achievements, and admissions for the 2026-2027 academic year." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Banners />
        <Stats />
        <SchoolSearch />
        <About />
        <SuccessStories />
        <Gallery />
        <News />
      </main>
      <Footer />
    </div>
  );
}
