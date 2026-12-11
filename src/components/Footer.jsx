import React from "react";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react"; // Removed Video from here
import Container from "./Container";
import logoTransImg from "../assets/logotrans.png";

export default function Footer({ t, onNavigate, onOpenInquiry }) {
  function handleNav(e, id) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(id);
  }
  function handleInquiry(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpenInquiry();
  }
  const linkClass = "text-left transition-colors duration-200 hover:text-gold";
  return (
    <footer className="border-t border-primary/10 bg-primary-dark text-bg-main transition-colors duration-200">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: Brand Info */}
        <div className="flex flex-col">
          <div>
            <div className="flex items-center gap-3 justify-start">
              <div className="flex h-10 w-15 items-center justify-center overflow-hidden rounded-md">
                <img 
                  src={logoTransImg} 
                  alt="Artistic School Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display text-xl font-semibold tracking-wide text-white leading-none">
                Artistic School
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bg-main/70">
              A premium cosmetology, esthetics, and massage therapy school built
              around hands-on craft and real career outcomes.
            </p>
          </div>
          
          {/* Social Row Wrapper */}
          <div className="mt-6 flex gap-3">
            <a 
              href="https://www.instagram.com/artisticschoolofnails/" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram" 
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-bg-main/80 transition-all duration-200 hover:bg-gold hover:text-primary-dark hover:scale-105"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a 
              href="https://www.facebook.com/orlandobeautyschool" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Facebook" 
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-bg-main/80 transition-all duration-200 hover:bg-gold hover:text-primary-dark hover:scale-105"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a 
              href="https://www.tiktok.com/@orlandobeautyschool" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="TikTok" 
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-bg-main/80 transition-all duration-200 hover:bg-gold hover:text-primary-dark hover:scale-105"
            >
              <svg 
                className="h-4 w-4 fill-current" 
                viewBox="0 0 448 512" 
                xmlns="http://w3.org"
              >
                <path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25v178.72A162.55 162.55 0 1 1 185 188.31v89.89a72.69 72.69 0 1 0 40.23 65.1V0h89.89a109.13 109.13 0 0 0 109.11 109.11v89.8a208.46 208.46 0 0 1-22.23 1z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Explore Routes */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gold">{t.nav.programs || "Explore"}</h4>
          <ul className="mt-5 space-y-3.5 text-sm text-bg-main/70">
            <li>
              <a href="/programs" onClick={(e) => handleNav(e, "programs")} className={linkClass}>
                {t.nav.programs}
              </a>
            </li>
            <li>
              <a href="/gallery" onClick={(e) => handleNav(e, "gallery")} className={linkClass}>
                {t.nav.gallery}
              </a>
            </li>
            <li>
              <a href="/services" onClick={(e) => handleNav(e, "services")} className={linkClass}>
                {t.nav.services}
              </a>
            </li>
            <li>
              <a href="/inquiry" onClick={handleInquiry} className={linkClass}>
                {t.nav.inquiry}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Resources Info */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gold">Resources</h4>
          <ul className="mt-5 space-y-3.5 text-sm text-bg-main/70">
            <li>
              <a href="/faq" onClick={(e) => handleNav(e, "faq")} className={linkClass}>
                {t.nav.faq}
              </a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => handleNav(e, "contact")} className={linkClass}>
                {t.nav.contact}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Details */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gold">Location</h4>
          <ul className="mt-5 space-y-4 text-sm text-bg-main/70">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold/80" /> 
              <a href="tel:+14072080608" className="transition-colors duration-200 hover:text-gold">(407) 208-0608</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold/80" /> 
              <a href="mailto:orlandobeautyschool@gmail.com" className="break-all transition-colors duration-200 hover:text-gold">orlandobeautyschool@gmail.com</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" /> 
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Artistic+School+of+Nails+%26+Cosmetology+5232+S+Orange+Ave+Suite+B+Orlando+FL+32809" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="leading-relaxed transition-colors duration-200 hover:text-gold"
              >
                5232 S. Orange Ave Suite B,<br />Orlando, FL 32809
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* Sub-footer Attribution Strip */}
      <div className="border-t border-white/5 py-6 bg-black/10">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-bg-main/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Artistic School of Nails &amp; Cosmetology. All rights reserved.</p>
          <p className="font-medium tracking-wide">Licensed by the State Board of Cosmetology</p>
        </Container>
      </div>
    </footer>
  );
}
