import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/updatedImg/logos/logo_transparent_fixed.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Achievements", href: "#achievements" },
  { label: "Admissions", href: "#admissions" },
  { label: "Gallery", href: "#gallery" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden md:block bg-gradient-deep text-white text-xs">
        <div className="mx-auto max-w-7xl px-6 h-9 flex items-center justify-between">
          <span className="opacity-90">Admissions Open 2026-2027 | 22 states | 248 cities | 950 schools</span>
          <a href="tel:04044600600" className="inline-flex items-center gap-1.5 hover:opacity-80">
            <Phone className="w-3 h-3" /> Admission Enquiry: 040-44600600
          </a>
        </div>
      </div>

      <div className="bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18 py-3">
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="Sri Chaitanya Schools logo" className="w-11 h-11 rounded-xl object-cover shadow-glow" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold text-foreground">Sri Chaitanya</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Schools</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-brand group-hover:w-full transition-all" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#admissions" className="hidden md:inline-flex items-center px-5 py-2.5 rounded-lg bg-gradient-deep text-white text-sm font-semibold shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-all">
              Admission Enquiry
            </a>
            <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
              <a href="#admissions" className="mt-2 inline-flex justify-center items-center px-4 py-2.5 rounded-lg bg-gradient-deep text-white text-sm font-semibold">
                Admission Enquiry
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
