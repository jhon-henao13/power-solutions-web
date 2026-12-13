import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import plantaImg from "../assets/solutions-catalog/planta.webp";
import upsImg from "../assets/solutions-catalog/ups.webp";

const solutions = [
  {
    id: "planta",
    quoteSolution: "Planta de Emergencia",
    badge: "20 - 3,600 kW",
    title: "Plantas de Emergencia",
    image: plantaImg,
    imageAlt: "Planta de emergencia industrial",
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
    image: upsImg,
    imageAlt: "Sistema UPS industrial",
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


function SolutionImage({ src, alt }) {
  return (
    <div className="relative h-[325px] sm:h-[345px] w-full bg-[#091326] overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091326]/35 via-transparent to-transparent" />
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
                <SolutionImage src={item.image} alt={item.imageAlt} />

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