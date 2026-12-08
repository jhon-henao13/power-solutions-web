import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import logoWidth from "../assets/logo-width.png";

export default function Navbar({ onQuoteClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Llave en Mano", href: "#llave-en-mano" },
    { label: "Equipos", href: "#equipos" },
    { label: "Sectores", href: "#sectores" },
    { label: "Alianzas", href: "#alianzas" },
  ];

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 md:top-6 inset-x-0 z-50 px-4 sm:px-6 lg:px-8"
    >
      <div
        className={`max-w-[1280px] mx-auto bg-white/95 backdrop-blur-md rounded-2xl md:rounded-[30px] px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "shadow-navbar ring-1 ring-slate-200/80" : "shadow-navbar"
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center shrink-0">
          <img
            src={logoWidth}
            alt="Power Solutions"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        {/* Navegación Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-semibold text-[#1E293B] hover:text-[#D11D27] transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#D11D27] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Acciones Derecha */}
        <div className="hidden sm:flex items-center gap-3 md:gap-4">
          <a
            href="tel:5516865241"
            className="flex items-center gap-2.5 bg-[#F4F6F9] hover:bg-slate-200/70 text-[#0E1A35] font-bold text-[13.5px] px-3.5 py-2 rounded-full transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-xs text-[#0E1A35]">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span>55 1686 5241</span>
          </a>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onQuoteClick}
            className="bg-[#D11D27] hover:bg-[#B3151E] text-white font-bold text-[13.5px] px-5 py-2.5 rounded-full shadow-sm transition-colors cursor-pointer"
          >
            Cotizar Proyecto
          </motion.button>
        </div>

        {/* Botón Menú Móvil */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-[#0E1A35] hover:bg-slate-100"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Dropdown Móvil */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden max-w-[1280px] mx-auto mt-2 bg-white rounded-2xl p-5 shadow-xl border border-slate-100"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[15px] font-semibold text-[#0E1A35] py-1.5 hover:text-[#D11D27]"
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-slate-100 my-1" />
              <a
                href="tel:5516865241"
                className="flex items-center justify-center gap-2 bg-[#F4F6F9] text-[#0E1A35] font-bold text-sm py-2.5 rounded-full"
              >
                <Phone className="w-4 h-4" />
                55 1686 5241
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onQuoteClick?.();
                }}
                className="bg-[#D11D27] text-white font-bold text-sm py-3 rounded-full"
              >
                Cotizar Proyecto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}