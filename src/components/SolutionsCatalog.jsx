import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const solutions = [
  {
    id: "planta",
    quoteSolution: "Planta de Emergencia",
    badge: "20 - 3,600 kW",
    title: "Plantas de Emergencia",
    placeholderLabel: "FOTO REAL: PLANTA DE ENERGÍA",
    ctaText: "Cotizar Planta de Emergencia",
    kind: "generator",
    specs: [
      { label: "Combustibles", value: "Diésel · Gas Natural · Gas LP" },
      {
        label: "Motores / Alternadores",
        value: "Cummins, Lister Petter · Stamford, Leroy-Somer",
      },
      {
        label: "Ingeniería propia",
        value: "Caseta acústica ergonómica llave en mano",
      },
      {
        label: "Garantía directa",
        value: "1 año o 1,000 hrs (extensible +1 año)",
      },
    ],
  },
  {
    id: "ups",
    quoteSolution: "UPS Industrial",
    badge: "1 - 1,200 kVA",
    title: "Sistemas UPS Industriales",
    placeholderLabel: "FOTO REAL: UPS INDUSTRIAL INBUSTRONIC",
    ctaText: "Cotizar UPS Industrial",
    kind: "ups",
    specs: [
      { label: "Respaldo oficial", value: "Distribuidor Elite Industronic" },
      {
        label: "Topología",
        value: "Doble conversión IGBT · Modulares Hot Swap · Litio",
      },
      {
        label: "Operación México",
        value: "Diseñado para respaldo de energía y variaciones de voltaje · FP 1.0",
      },
      {
        label: "Garantía directa",
        value: "2 años + 16 centros de servicio en México",
      },
    ],
  },
];

function PhotoPlaceholder({ kind, label }) {
  return (
    <div
      className="relative h-[225px] sm:h-[245px] w-full bg-[#091326] overflow-hidden flex flex-col items-center justify-center p-6 select-none"
      style={{
        backgroundImage: `
          linear-gradient(135deg, rgba(255,255,255,0.03) 25%, transparent 25%),
          linear-gradient(225deg, rgba(255,255,255,0.03) 25%, transparent 25%),
          linear-gradient(45deg, rgba(255,255,255,0.03) 25%, transparent 25%),
          linear-gradient(315deg, rgba(255,255,255,0.03) 25%, #091326 25%)
        `,
        backgroundPosition: "28px 0, 28px 0, 0 0, 0 0",
        backgroundSize: "56px 56px",
        backgroundRepeat: "repeat",
      }}
    >
      {/* Brillo central sutil */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,58,110,0.28)_0%,transparent_72%)]" />

      {/* Ilustración dummy temporal (reemplazar por <img src={...} /> al recibir fotos del cliente) */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mb-5 flex items-center justify-center"
      >
        {kind === "generator" ? (
          <svg
            viewBox="0 0 140 84"
            className="w-32 sm:w-36 h-auto drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
            fill="none"
            aria-hidden="true"
          >
            {/* Escape superior */}
            <path
              d="M34 18V7H46"
              stroke="#64748B"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cuerpo principal de caseta */}
            <rect
              x="22"
              y="18"
              width="96"
              height="52"
              rx="8"
              fill="#C81E2B"
            />
            {/* Puertas / rejillas */}
            <rect
              x="34"
              y="28"
              width="28"
              height="32"
              rx="3"
              fill="#7F131B"
              stroke="#E11D48"
              strokeWidth="1.5"
            />
            <rect
              x="72"
              y="28"
              width="34"
              height="32"
              rx="3"
              fill="#7F131B"
              stroke="#E11D48"
              strokeWidth="1.5"
            />
            {/* Base */}
            <rect x="18" y="70" width="104" height="6" rx="3" fill="#334155" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 96 104"
            className="w-24 sm:w-28 h-auto drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
            fill="none"
            aria-hidden="true"
          >
            {/* Gabinete vertical UPS */}
            <rect
              x="22"
              y="8"
              width="52"
              height="86"
              rx="8"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="2.5"
            />
            {/* Pantalla de onda */}
            <rect x="30" y="18" width="36" height="22" rx="4" fill="#0F172A" />
            <path
              d="M34 29H41L44 23L48 35L51 29H62"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Módulos inferiores */}
            <rect x="30" y="48" width="36" height="10" rx="2" fill="#334155" />
            <rect x="30" y="63" width="36" height="10" rx="2" fill="#334155" />
            <circle cx="60" cy="82" r="3" fill="#22C55E" />
          </svg>
        )}
      </motion.div>

      {/* Cápsula de etiqueta dummy */}
      <span className="relative z-10 bg-black/55 backdrop-blur-md border border-white/10 text-slate-200 text-[10px] sm:text-[10.5px] font-bold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full">
        {label}
      </span>
    </div>
  );
}

export default function SolutionsCatalog({ onSelectSolution }) {
  return (
    <section
      id="equipos"
      className="relative bg-[#F4F6F9] py-20 sm:py-24 lg:py-28 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4 mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center bg-[#E6ECF5] px-3.5 py-1.5 rounded-full">
            <span className="text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.12em] text-[#334E7A] uppercase">
              SOLUCIONES PRINCIPALES
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-extrabold text-[#0E1A35] leading-[1.08] tracking-[-0.025em]">
            Respaldo eléctrico industrial a la medida
            <span className="text-[#D11D27]">.</span>
          </h2>
        </motion.div>

        {/* Grid de 2 Tarjetas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {solutions.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-[26px] overflow-hidden border border-slate-200/80 shadow-[0_12px_34px_-14px_rgba(14,26,53,0.1)] hover:shadow-[0_24px_50px_-16px_rgba(14,26,53,0.18)] flex flex-col justify-between transition-all duration-300"
            >
              <div>
                {/* Área superior de fotografía */}
                <div className="overflow-hidden transition-transform duration-500 group-hover:[&>div>div:first-child]:scale-105">
                  <PhotoPlaceholder kind={item.kind} label={item.placeholderLabel} />
                </div>

                {/* Cuerpo de especificaciones */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h3 className="text-[22px] sm:text-[25px] font-extrabold text-[#0E1A35] tracking-tight">
                      {item.title}
                    </h3>

                    <span className="bg-[#FDECEC] text-[#D11D27] text-[11.5px] sm:text-[12px] font-extrabold px-3.5 py-1.5 rounded-full tracking-tight">
                      {item.badge}
                    </span>
                  </div>

                  {/* Filas técnicas */}
                  <dl className="divide-y divide-slate-100 border-t border-b border-slate-100 text-[13px] sm:text-[13.5px]">
                    {item.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                      >
                        <dt className="text-[#64748B] font-medium shrink-0">
                          {spec.label}
                        </dt>
                        <dd className="text-[#0E1A35] font-bold sm:text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Botón CTA Inferior */}
              <div className="px-6 sm:px-8 pb-7 sm:pb-8 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectSolution?.(item.quoteSolution)}
                  className="w-full bg-[#0E1A35] hover:bg-[#16274E] text-white font-bold text-[13.5px] sm:text-[14px] py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  <span>{item.ctaText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}