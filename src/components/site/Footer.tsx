import { Phone, MapPin, ExternalLink } from "lucide-react";
import logo from "@/assets/updatedImg/logos/logo_transparent_fixed.png";
import { Reveal } from "@/components/site/Reveal";

export function Footer() {
  return (
    <footer id="contact" className="bg-gradient-deep text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-10">
        <Reveal className="lg:col-span-2" variant="right">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sri Chaitanya Schools logo" className="w-11 h-11 rounded-xl bg-white object-cover" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold">Sri Chaitanya</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">Schools</span>
            </span>
          </div>
          <p className="mt-5 text-sm text-white/70 max-w-md leading-relaxed">
            Sri Chaitanya Schools combines academic excellence, student values, modern facilities, and holistic development to help learners grow with confidence.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h4 className="font-display font-bold mb-5 text-lg">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#facilities" className="hover:text-white transition-colors">Facilities</a></li>
            <li><a href="#achievements" className="hover:text-white transition-colors">Achievements</a></li>
            <li><a href="#admissions" className="hover:text-white transition-colors">Admissions</a></li>
            <li>
              <a href="https://srichaitanyaschool.net/about-us" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                Official About Page <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={180}>
          <h4 className="font-display font-bold mb-5 text-lg">Reach Us</h4>
          <ul className="space-y-3.5 text-sm text-white/70">
            <li className="flex gap-3"><MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--brand-mint)" }} /> Plot No: 80, Sri Sai Plaza, Ayyappa Society Main Road, Madhapur, Hyderabad, Telangana - 500081</li>
            <li className="flex gap-3"><Phone className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--brand-mint)" }} /> 040-44600600 / 69106666 Ext. 401/402</li>
          </ul>
        </Reveal>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <Reveal className="rounded-2xl overflow-hidden border border-white/15 shadow-card" variant="zoom">
          <iframe
            title="Sri Chaitanya School location map"
            src="https://www.google.com/maps?q=Plot%20No%2080%2C%20Sri%20Sai%20Plaza%2C%20Ayyappa%20Society%20Main%20Road%2C%20Madhapur%2C%20Hyderabad%2C%20Telangana%20500081&z=16&output=embed"
            className="w-full h-[320px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
      <div className="border-t border-white/10">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Sri Chaitanya Schools. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="https://srichaitanyaschool.net/" target="_blank" rel="noreferrer" className="hover:text-white">Official Site</a>
            <a href="https://srichaitanyaschool.net/about-us" target="_blank" rel="noreferrer" className="hover:text-white">About</a>
            <a href="https://srichaitanyaschool.net/our-facilities" target="_blank" rel="noreferrer" className="hover:text-white">Facilities</a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
