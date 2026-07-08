import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { label: "Home", id: "hero" },
  { label: "Menu", id: "menu" },
  { label: "Reservations", id: "reservations" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    const ids = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const link = linkRefs.current[activeSection];
    if (link && navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      setIndicatorStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }
  }, [activeSection]);

  const handleNav = (id) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(id === "hero" ? "/" : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_0_20px_rgba(255,181,153,0.2)]"
    >
      <div className="max-w-container-max mx-auto flex items-center justify-between px-margin-mobile md:px-margin-desktop py-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-headline text-headline-md text-primary tracking-tighter hover:scale-105 transition-transform"
        >
          NEON BISTRO
        </Link>

        <div className="hidden md:flex items-center gap-gutter relative">
          {sections.map((section, i) => (
            <motion.button
              key={section.label}
              ref={(el) => (linkRefs.current[section.id] = el)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.4 }}
              onClick={() => handleNav(section.id)}
              className={`font-label text-interactive transition-colors duration-300 pb-1 ${
                activeSection === section.id && isHome
                  ? "text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {section.label}
            </motion.button>
          ))}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="absolute bottom-0 h-[2px] bg-primary rounded-full"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
              opacity: isHome ? 1 : 0,
              boxShadow: "0 0 10px rgba(255,181,153,0.5)",
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255,95,0,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-container text-black px-6 py-3 rounded font-label text-label-caps glow-sm ml-2"
          >
            Order Now
          </motion.button>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-primary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={mobileOpen ? "M18 6L6 18M6 6l12 12" : "M3 12h18M3 6h18M3 18h18"} />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-surface/95 backdrop-blur-xl border-t border-outline-variant/30"
          >
            <div className="flex flex-col items-center gap-4 px-margin-mobile py-6">
              {sections.map((section) => (
                <button
                  key={section.label}
                  onClick={() => handleNav(section.id)}
                  className={`font-label text-interactive transition-all ${
                    activeSection === section.id ? "text-primary" : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {section.label}
                </button>
              ))}
              <button className="bg-primary-container text-black px-8 py-3 rounded font-label text-label-caps glow-sm mt-2">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
