import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import bannerCtaImg from "../assets/banner-cta.png";

export default function FinancingBanner({ onQuoteClick }) {
  return (
    <section
      id="financiamiento"
      aria-label="Financiamiento y arrendamiento"
      className="relative bg-white py-14 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group relative rounded-[24px] overflow-hidden bg-[#06183D] shadow-[0_28px_60px_-15px_rgba(6,24,61,0.45)] min-h-[300px] sm:min-h-[330px] flex flex-col lg:block"
        >
          {/* LADO DERECHO (FONDO): Imagen con tinte rojo ocupando la mitad derecha */}
          <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%] min-h-[240px] sm:min-h-[270px] overflow-hidden order-2">
            <img
              src={bannerCtaImg}
              alt="Análisis financiero y cálculo de flujo CAPEX para proyectos eléctricos"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Tinte rojo intenso fiel a la referencia */}
            <div
              className="absolute inset-0 bg-[#C81622]/85 mix-blend-multiply transition-opacity duration-300 group-hover:bg-[#C81622]/90"
            />
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#7A0911]/80 via-[#D11D27]/45 to-[#D11D27]/30"
            />

            {/* Contenedor inferior derecho: Badge + Texto agrupados */}
            <div className="relative z-10 h-full p-6 sm:p-8 lg:p-9 flex flex-col justify-end items-end text-right">
              <div className="flex flex-col items-end gap-2.5">
                <span className="inline-flex items-center bg-white/20 backdrop-blur-md text-white text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] px-3 py-1 rounded-full">
                  100% DEDUCIBLE (LEASING)
                </span>

                <p className="text-[20px] sm:text-[23px] lg:text-[25px] font-extrabold text-white tracking-[-0.02em] leading-tight">
                  Protege tu flujo CAPEX
                </p>
              </div>
            </div>
          </div>

          {/* LADO IZQUIERDO (PRIMER PLANO): Bloque Azul Marino con corte diagonal */}
          <div className="relative z-10 lg:w-[61%] bg-[#06183D] px-7 py-9 sm:px-11 sm:py-11 lg:py-12 lg:pl-12 lg:pr-20 flex flex-col justify-center order-1 lg:[clip-path:polygon(0_0,100%_0,89%_100%,0_100%)]">
            <div className="max-w-[460px] space-y-4">
              {/* Eyebrow */}
              <div className="inline-flex items-center bg-white/10 px-3.5 py-1.5 rounded-full">
                <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200">
                  FINANCIAMIENTO Y ARRENDAMIENTO
                </span>
              </div>

              {/* Título */}
              <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-extrabold text-white tracking-[-0.025em] leading-[1.12]">
                Ejecuta tu proyecto sin descapitalizarte.
              </h2>

              {/* Descripción */}
              <p className="text-[13.5px] sm:text-[14.5px] text-slate-300/90 leading-relaxed font-normal">
                Planes de financiamiento directo y arrendamiento (leasing) deducible de impuestos para proyectos llave en mano de plantas de emergencia y UPS.
              </p>

              {/* Botón CTA Blanco */}
              <div className="pt-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onQuoteClick}
                  className="group/btn bg-white hover:bg-slate-100 text-[#06183D] font-bold text-[12.5px] sm:text-[13px] px-6 py-3.5 rounded-full inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Consultar planes de financiamiento</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
