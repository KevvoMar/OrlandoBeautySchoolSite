import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Programs from "./components/Programs";
import ContinuedEducation from "./components/ContinuedEducation";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import StudentSpotlight from "./components/StudentSpotlight";
import CareerPaths from "./components/CareerPaths";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Shop from "./components/Shop";
import InquiryGate from "./components/InquiryGate";
import Container from "./components/Container";
import Button from "./components/Button";
import { translations } from "./lib/i18n";

const SITE_URL = "https://www.orlandobeautyschool.com";

const PAGE_META = {
  home: {
    path: "/",
    title: "Artistic School of Nails & Cosmetology | Orlando Beauty School",
    description:
      "Orlando's premier private beauty school. Comprehensive hands-on programs in Cosmetology, Nail Technology, Esthetics, and Skin Care. Flexible schedules available.",
  },
  programs: {
    path: "/programs",
    title: "Beauty School Programs in Orlando | Artistic School of Nails & Cosmetology",
    description:
      "Explore licensure programs in Orlando, including cosmetology, nail technology, facial specialist, full specialist, lash extensions, and microblading.",
  },
  "continued-education": {
    path: "/continued-education",
    title: "Continued Education | Artistic School of Nails & Cosmetology",
    description:
      "Certification classes and continued education hours for working beauty professionals in Orlando, Florida.",
  },
  services: {
    path: "/services",
    title: "Student Clinic Salon Services & Prices | Artistic School Orlando",
    description:
      "Salon-quality hair, nail, skin, waxing, and massage services provided by supervised students at student-friendly prices in Orlando.",
  },
  gallery: {
    path: "/gallery",
    title: "Campus Gallery | Artistic School of Nails & Cosmetology Orlando",
    description:
      "Look inside the training salon and spa floors at Artistic School of Nails & Cosmetology in Orlando, Florida.",
  },
  spotlight: {
    path: "/spotlight",
    title: "Student Spotlight | Artistic School of Nails & Cosmetology",
    description:
      "See where graduates of Artistic School of Nails & Cosmetology in Orlando land after licensure.",
  },
  careers: {
    path: "/careers",
    title: "Beauty Career Paths | Artistic School of Nails & Cosmetology",
    description:
      "One beauty license, many directions. Explore career paths for cosmetology, nail, and skin care graduates in Orlando.",
  },
  faq: {
    path: "/faq",
    title: "Beauty School FAQ | Artistic School of Nails & Cosmetology Orlando",
    description:
      "Common questions about programs, schedules, admissions, and student clinic services at our Orlando beauty school.",
  },
  contact: {
    path: "/contact",
    title: "Contact & Visit | Artistic School of Nails & Cosmetology Orlando",
    description:
      "Visit Artistic School of Nails & Cosmetology at 5232 S. Orange Ave Suite B, Orlando, FL 32809. Call (407) 208-0608.",
  },
  inquiry: {
    path: "/inquiry",
    title: "Request Pricing | Artistic School of Nails & Cosmetology Orlando",
    description:
      "Request program pricing and schedule a campus visit at Artistic School of Nails & Cosmetology in Orlando, Florida.",
  },
  shop: {
    path: "/shop",
    title: "Shop | Artistic School of Nails & Cosmetology",
    description: "Professional-grade student kits and tools from Artistic School of Nails & Cosmetology.",
    robots: "noindex, follow",
  },
};

const KNOWN_VIEWS = new Set(Object.keys(PAGE_META));

function viewFromPath(pathname) {
  const path = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!path || path === "home") return "home";
  return path;
}

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    if (selector.includes('name="description"')) el.setAttribute("name", "description");
    if (selector.includes('name="robots"')) el.setAttribute("name", "robots");
    if (selector.includes('rel="canonical"')) el.setAttribute("rel", "canonical");
    if (selector.includes('property="og:title"')) el.setAttribute("property", "og:title");
    if (selector.includes('property="og:description"')) el.setAttribute("property", "og:description");
    if (selector.includes('property="og:url"')) el.setAttribute("property", "og:url");
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function NotFound({ onNavigate }) {
  function handleHome(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate("home");
  }
  return (
    <section className="bg-bg-main py-24">
      <Container className="max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="mt-3 text-4xl font-medium leading-[1.1] text-text-main sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-muted">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Button as="a" href="/" onClick={handleHome} variant="primary" className="mt-8">
          Back to homepage
        </Button>
      </Container>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [view, setView] = useState(() => viewFromPath(window.location.pathname));
  const t = translations[lang];
  const isKnownView = KNOWN_VIEWS.has(view);

  useEffect(() => {
    const handlePopState = () => setView(viewFromPath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const meta = isKnownView
      ? PAGE_META[view]
      : {
          path: window.location.pathname,
          title: "Page Not Found | Artistic School of Nails & Cosmetology",
          description: "The page you're looking for doesn't exist or may have moved.",
          robots: "noindex, follow",
        };
    const canonical = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[name="robots"]', "content", meta.robots || "index, follow");
    setMeta('link[rel="canonical"]', "href", canonical);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", canonical);
  }, [view, isKnownView]);

  function updateUrl(targetView) {
    const targetPath = targetView === "home" ? "/" : `/${targetView}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  }

  function navigate(id) {
    setView(id);
    updateUrl(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openInquiry() {
    navigate("inquiry");
  }

  function backToSite() {
    navigate("home");
  }

  return (
    <div className="min-h-screen bg-bg-main font-body text-text-main">
      <Navbar
        t={t}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "es" : "en"))}
        onNavigate={navigate}
        onOpenInquiry={openInquiry}
        view={view}
      />

      {view === "inquiry" ? (
        <InquiryGate t={t} onBack={backToSite} />
      ) : view === "programs" ? (
        <Programs onOpenInquiry={openInquiry} />
      ) : view === "continued-education" ? (
        <ContinuedEducation onOpenInquiry={openInquiry} />
      ) : view === "services" ? (
        <Services onOpenInquiry={openInquiry} />
      ) : view === "gallery" ? (
        <Gallery />
      ) : view === "spotlight" ? (
        <StudentSpotlight />
      ) : view === "careers" ? (
        <CareerPaths />
      ) : view === "faq" ? (
        <FAQ />
      ) : view === "contact" ? (
        <Contact onOpenInquiry={openInquiry} />
      ) : view === "shop" ? (
        <Shop />
      ) : view === "home" ? (
        <>
          <Hero onOpenInquiry={openInquiry} onNavigate={navigate} />
          <WhyChooseUs />
        </>
      ) : (
        <NotFound onNavigate={navigate} />
      )}

      <Footer t={t} onNavigate={navigate} onOpenInquiry={openInquiry} />
    </div>
  );
}
