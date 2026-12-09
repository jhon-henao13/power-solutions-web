import { motion } from "framer-motion";
import logoWidth from "../assets/logo-width.png";

export default function Footer({ onQuoteClick }) {
  const currentYear = new Date().getFullYear();

  const whatsappUrl = `https://wa.me/525516865241?text=${encodeURIComponent(
    "Hola Power Solutions, quiero cotizar un proyecto eléctrico y recibir respuesta en menos de 1 hora."
  )}`;

  return (
    <footer className="relative text-white overflow-hidden">
      {/* ================= BLOQUE SUPERIOR CTA (GRID OSCURO) ================= */}
      <div
        className="relative bg-[#0B1733] py-20 sm:py-24 lg:py-28 border-t border-white/10 overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: "44px 44px",
        }}
      >
        {/* Viñeta radial para profundidad y foco central */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,23,51,0.18)_0%,rgba(6,13,29,0.72)_100%)]" />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7"
        >
          <h2 className="text-[32px] sm:text-[44px] lg:text-[50px] font-extrabold text-white tracking-[-0.025em] leading-[1.09]">
            Asegura la continuidad eléctrica de tu próximo proyecto
            <span className="text-[#D11D27]">.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onQuoteClick}
              className="bg-[#D11D27] hover:bg-[#B81620] text-white font-bold text-[13.5px] sm:text-[14px] px-7 py-3.5 rounded-full shadow-[0_12px_28px_-6px_rgba(209,29,39,0.5)] transition-colors cursor-pointer"
            >
              Cotizar proyecto
            </motion.button>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 text-slate-100 font-semibold text-[13.5px] sm:text-[14px] px-6 py-3.5 rounded-full transition-colors"
            >
              WhatsApp · Respuesta &lt; 1 hr
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* ================= FRANJA INFERIOR CORPORATIVA ================= */}
      <div className="bg-[#060E21] pt-11 pb-8 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-10 border-b border-white/10 items-start"
          >
            {/* Logo */}
            <div className="md:col-span-5 flex items-center">
              <a href="#" className="inline-flex items-center group">
                <img
                  src={logoWidth}
                  alt="Power Solutions"
                  className="h-9 sm:h-10 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>

            {/* Oficina Corporativa */}
            <div className="md:col-span-4 space-y-2 text-[12.5px] sm:text-[13px]">
              <h3 className="font-bold text-white tracking-tight">
                Oficina Corporativa
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Capital Reforma, Torre B, Piso 10
                <br />
                Av. Paseo de la Reforma 250, Col. Juárez, CDMX, C.P.
                <br />
                06600
              </p>
            </div>

            {/* Contacto Directo */}
            <div className="md:col-span-3 space-y-2 text-[12.5px] sm:text-[13px]">
              <h3 className="font-bold text-white tracking-tight">
                Contacto Directo
              </h3>
              <div className="space-y-1 text-slate-400">
                <a
                  href="tel:5516865241"
                  className="block hover:text-white transition-colors"
                >
                  55 1686 5241
                </a>
                <a
                  href="mailto:ventasmx@peepower.com.mx"
                  className="block hover:text-white transition-colors break-all"
                >
                  ventasmx@peepower.com.mx
                </a>
              </div>
            </div>
          </motion.div>

          {/* Barra Legal Inferior */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-slate-400">
            <p>© {currentYear} Power Solutions. Todos los derechos reservados.</p>

            <a
              href="#aviso-de-privacidad"
              className="hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-white transition-colors"
            >
              Aviso de Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}