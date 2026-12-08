import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";
import logoWidth from "../assets/logo-width.png";

export default function Footer({ onQuoteClick }) {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "Llave en Mano", href: "#llave-en-mano" },
    { label: "Equipos (Plantas y UPS)", href: "#equipos" },
    { label: "Sectores Críticos", href: "#sectores" },
    { label: "Alianzas y Clientes", href: "#alianzas" },
  ];

  const solutionsLinks = [
    "Plantas de Emergencia (20–3,600 kW)",
    "UPS Industriales y Respaldo Crítico",
    "Ingeniería e Instalación Llave en Mano",
    "Financiamiento y Leasing Operativo",
  ];

  return (
    <footer className="relative bg-[#0A1329] text-slate-300 border-t border-white/10 overflow-hidden">
      {/* Resplandor decorativo sutil */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[220px] bg-[#0E1A35] blur-3xl opacity-80" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Bloque superior CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#0E1A35]/90 border border-white/10 rounded-3xl p-6 sm:p-8 mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-xl"
        >
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#F87171]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D11D27]" />
              <span>Respuesta técnica en menos de 1 hora</span>
            </div>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-white tracking-tight leading-snug">
              ¿Listo para asegurar continuidad eléctrica sin retrasos<span className="text-[#D11D27]">?</span>
            </h2>
            <p className="text-sm text-slate-300">
              Cálculo de carga, suministro con stock en 6 días e instalación llave en mano con cobertura nacional.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onQuoteClick}
              className="bg-[#D11D27] hover:bg-[#B3151E] text-white font-bold text-[13.5px] px-6 py-3.5 rounded-full inline-flex items-center gap-2 shadow-lg shadow-[#D11D27]/25 transition-colors cursor-pointer"
            >
              <span>Cotizar Proyecto</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>

            <a
              href="tel:5516865241"
              className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[13.5px] px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F87171]" />
              <span>55 1686 5241</span>
            </a>
          </div>
        </motion.div>

        {/* Grid principal de 4 columnas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Columna 1: Marca */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-block bg-white/95 px-3.5 py-2 rounded-xl">
              <img
                src={logoWidth}
                alt="Power Solutions"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              15 años respaldando infraestructura crítica con +100 MW instalados en plantas de emergencia, UPS industriales y proyectos eléctricos llave en mano.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Stock en 6 días • Cobertura Nacional</span>
            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D11D27] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Soluciones */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              Soluciones
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {solutionsLinks.map((solution) => (
                <li key={solution} className="leading-snug">
                  <button
                    type="button"
                    onClick={onQuoteClick}
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {solution}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:5516865241"
                  className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D11D27] shrink-0 mt-0.5" />
                  <span className="font-semibold">55 1686 5241</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ingenieria@powersolutions.com"
                  className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D11D27] shrink-0 mt-0.5" />
                  <span>ingenieria@powersolutions.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-[#D11D27] shrink-0 mt-0.5" />
                <span>Cobertura Nacional</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Power Solutions. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#privacidad" className="hover:text-white transition-colors">
              Aviso de Privacidad
            </a>
            <a href="#terminos" className="hover:text-white transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}