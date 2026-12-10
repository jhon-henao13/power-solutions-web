import { motion } from "framer-motion";
import {
  ZapOff,
  TrendingDown,
  Zap,
  BatteryLow,
  AlertOctagon,
  Radio,
  Activity,
  Repeat,
  Waves,
  FileDown,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const electricalProblems = [
  {
    number: "01",
    title: "Cortes de energía",
    subtitle: "Power Failure",
    solution: "Respaldo inmediato por baterías con transferencia de 0 ms.",
    icon: ZapOff,
  },
  {
    number: "02",
    title: "Caídas de voltaje",
    subtitle: "Power Sag",
    solution: "Estabilización continua sin interrumpir servidores ni PLC.",
    icon: TrendingDown,
  },
  {
    number: "03",
    title: "Picos de voltaje",
    subtitle: "Power Surge",
    solution: "Acondicionamiento activo dentro de especificaciones.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Bajo voltaje sostenido",
    subtitle: "Undervoltage",
    solution: "Regulación constante sin desgastar innecesariamente baterías.",
    icon: BatteryLow,
  },
  {
    number: "05",
    title: "Sobrevoltaje sostenido",
    subtitle: "Overvoltage",
    solution: "Regeneración de energía mediante inversor de doble conversión.",
    icon: AlertOctagon,
  },
  {
    number: "06",
    title: "Ruido eléctrico",
    subtitle: "Electrical Line Noise",
    solution: "Filtrado contra interferencias EMI/RFI de maquinaria y variadores.",
    icon: Radio,
  },
  {
    number: "07",
    title: "Variaciones de frecuencia",
    subtitle: "Frequency Variation",
    solution: "Control estricto a 60 Hz, ideal junto a plantas de emergencia.",
    icon: Activity,
  },
  {
    number: "08",
    title: "Transitorios de conmutación",
    subtitle: "Switching Transients",
    solution: "Aislamiento ante maniobras de interruptores y bancos.",
    icon: Repeat,
  },
  {
    number: "09",
    title: "Distorsión armónica",
    subtitle: "Harmonic Distortion",
    solution: "Onda senoidal pura regenerada para cargas críticas.",
    icon: Waves,
  },
];

const comparisonLevels = [
  { name: "UPS Offline", score: "3 de 9", percent: "33%", active: false },
  { name: "UPS Interactivo", score: "5 de 9", percent: "56%", active: false },
  { name: "UPS Online Doble Conversión", score: "9 de 9", percent: "100%", active: true },
];

export default function UpsProblemsSection({ onQuoteUps }) {
  return (
    <section
      id="ups-problemas"
      aria-label="9 problemas eléctricos que soluciona un UPS Online"
      className="relative bg-white py-20 sm:py-24 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera + Tarjeta de Descarga PDF */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="inline-flex items-center gap-2 bg-[#FDECEC] px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D11D27]" />
              <span className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#D11D27]">
                PROTECCIÓN DE ENERGÍA CRÍTICA
              </span>
            </div>

            <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-extrabold text-[#0E1A35] leading-[1.08] tracking-[-0.025em]">
              Los 9 problemas eléctricos que soluciona un UPS Online
              <span className="text-[#D11D27]">.</span>
            </h2>

            <p className="text-[14.5px] sm:text-[15.5px] text-[#52627A] leading-relaxed max-w-2xl">
              Un corte eléctrico es solo una parte del riesgo. La tecnología de{" "}
              <strong className="text-[#0E1A35] font-bold">
                doble conversión (CA–CD / CD–CA)
              </strong>{" "}
              regenera una onda senoidal pura con{" "}
              <strong className="text-[#0E1A35] font-bold">
                0 ms de transferencia
              </strong>{" "}
              para blindar tus equipos contra las 9 perturbaciones de la red.
            </p>
          </motion.div>

          {/* Tarjeta Compacta Descarga PDF */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-[#0E1A35] text-white rounded-[24px] p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(14,26,53,0.35)] border border-white/10 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F87171]">
                  GUÍA TÉCNICA DESCARGABLE
                </span>
                <span className="bg-white/10 text-slate-200 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full">
                  PDF • 7 min
                </span>
              </div>

              <p className="text-[15px] sm:text-[16px] font-bold leading-snug">
                Descarga el artículo completo con la comparativa técnica (Offline vs. Interactivo vs. Online).
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.a
                  href="/docs/article1.pdf"
                  download="9-Problemas-Electricos-UPS-Online-PEE-Power-Solutions.pdf"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#D11D27] hover:bg-[#B3151E] text-white font-bold text-[13px] px-5 py-3 rounded-full inline-flex items-center gap-2 shadow-md transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Descargar guía en PDF</span>
                </motion.a>

                <button
                  type="button"
                  onClick={onQuoteUps}
                  className="text-[12.5px] font-bold text-slate-200 hover:text-white inline-flex items-center gap-1.5 px-2 py-2 transition-colors cursor-pointer"
                >
                  <span>Cotizar UPS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Grid 3x3 de los 9 Problemas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-10">
          {electricalProblems.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group bg-[#F4F6F9] hover:bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 hover:border-[#0E1A35]/20 shadow-[0_6px_22px_-12px_rgba(14,26,53,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(14,26,53,0.16)] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-[#0E1A35] text-[#0E1A35] group-hover:text-white border border-slate-200/80 group-hover:border-[#0E1A35] flex items-center justify-center transition-colors duration-300 shadow-2xs">
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>

                  <span className="text-[12px] font-extrabold tracking-wider text-[#D11D27] bg-[#FDECEC] px-2.5 py-1 rounded-full">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#0E1A35] tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {item.subtitle}
                </p>
                <p className="text-[13px] text-[#52627A] leading-relaxed font-medium">
                  {item.solution}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Barra Resumen Comparativa (3/9 vs 5/9 vs 9/9) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#F4F6F9] rounded-2xl p-5 sm:p-6 border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-1 max-w-md">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D11D27]">
              NIVEL DE PROTECCIÓN ELÉCTRICA
            </p>
            <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#0E1A35]">
              ¿Por qué elegir doble conversión frente a otros UPS?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 max-w-2xl">
            {comparisonLevels.map((lvl) => (
              <div
                key={lvl.name}
                className={`rounded-xl px-4 py-3 border ${
                  lvl.active
                    ? "bg-[#0E1A35] text-white border-[#0E1A35] shadow-sm"
                    : "bg-white text-[#0E1A35] border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-[11.5px] font-bold leading-tight ${
                      lvl.active ? "text-slate-200" : "text-[#52627A]"
                    }`}
                  >
                    {lvl.name}
                  </span>
                  {lvl.active && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                </div>
                <p
                  className={`text-[18px] font-extrabold tracking-tight ${
                    lvl.active ? "text-white" : "text-[#0E1A35]"
                  }`}
                >
                  {lvl.score}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}