import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

const states = ["Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Maharashtra", "Delhi", "West Bengal", "Gujarat"];
const cities = ["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Pune", "Kolkata", "Delhi", "Vijayawada"];
const districts = ["Central", "North", "South", "East", "West"];
const boards = ["CBSE", "ICSE", "IB", "State Board", "Cambridge"];

export function SchoolSearch() {
  const [form, setForm] = useState({ state: "", city: "", district: "", board: "" });

  return (
    <section id="admissions" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> Find Your School
          </Reveal>
          <Reveal as="h2" delay={80} className="mt-4 font-display text-3xl md:text-5xl font-bold">
            Locate a Sri Chaitanya near you
          </Reveal>
          <Reveal as="p" delay={160} className="mt-3 text-muted-foreground">
            Search across our school network by state, city, district or board.
          </Reveal>
        </div>

        <Reveal className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-card relative overflow-hidden" variant="zoom">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-brand" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "State", key: "state", opts: states },
              { label: "City", key: "city", opts: cities },
              { label: "District", key: "district", opts: districts },
              { label: "Board", key: "board", opts: boards },
            ].map((f, index) => (
              <Reveal key={f.key} delay={index * 90} className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">{f.label}</label>
                <select
                  value={(form as typeof form)[f.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  className="bg-input border border-border rounded-lg h-12 px-4 text-sm font-medium text-foreground focus:outline-none focus:border-brand focus:ring-2 focus:ring-ring/30 transition-all"
                >
                  <option value="">All {f.label}s</option>
                  {f.opts.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Reveal>
            ))}
          </div>
          <Reveal delay={260} className="mt-6 flex justify-center md:justify-end">
            <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-deep text-white font-semibold shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-all">
              <Search className="w-4 h-4" /> Search Schools
            </button>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
