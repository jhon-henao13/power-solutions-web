import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import step1Img from "../assets/3section/1.webp";
import step2Img from "../assets/3section/2.webp";
import step3Img from "../assets/3section/3.webp";
import step4Img from "../assets/3section/4.webp";

const steps = [
  {
    number: "01",
    title: "Cálculo y Levantamiento",
    description: "Dimensionamiento exacto de carga. Visita sin costo en CDMX.",
    image: step1Img,
    alt: "Planos arquitectónicos y levantamiento de carga eléctrica",
  },
  {
    number: "02",
    title: "Ingeniería y Fabricación",
    description: "Diseño acústico propio pensado para mantenimientos más ágiles.",
    image: step2Img,
    alt: "Ingeniero supervisando tablero de control y caseta acústica",
  },
  {
    number: "03",
    title: "Obra Civil, Maniobras e Instalación",
    description: "Grúa, bases, instalación eléctrica y transferencia automática.",
    image: step3Img,
    alt: "Preparación de obra civil y cimentación para planta eléctrica",
  },
  {
    number: "04",
    title: "Arranque y pruebas de operación",
    description: "Arranque certificado en sitio, garantía directa y soporte 24/7.",
    image: step4Img,
    alt: "Técnico realizando mediciones con multímetro y banco de carga",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function TurnkeyProcess({ onQuoteClick }) {
  return (
    <section
      id="llave-en-mano"
      className="relative bg-white py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-4"
          >
            {/* Badge Superior */}
            <div className="inline-flex items-center bg-[#FDECEC] px-3.5 py-1.5 rounded-full">
              <span className="text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.12em] text-[#D11D27] uppercase">
                INGENIERÍA LLAVE EN MANO
              </span>
            </div>

            {/* Título Principal */}
            <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-extrabold text-[#0E1A35] leading-[1.08] tracking-[-0.025em]">
              De los planos al arranque, un solo responsable
              <span className="text-[#D11D27]">.</span>
            </h2>
          </motion.div>

          {/* CTA Secundario Derecha */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <motion.button
              type="button"
              onClick={onQuoteClick}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 text-[13.5px] sm:text-[14px] font-bold text-[#0E1A35] hover:text-[#D11D27] transition-colors cursor-pointer"
            >
              <span>Solicitar levantamiento técnico</span>
              <span className="w-8 h-8 rounded-full bg-[#F4F6F9] group-hover:bg-[#D11D27] text-[#0E1A35] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Grid de 4 Pasos */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6"
        >
          {steps.map((step) => (
            <motion.article
              key={step.number}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-[#F4F6F9] rounded-[24px] overflow-hidden border border-slate-200/70 hover:border-[#0E1A35]/15 shadow-[0_8px_28px_-12px_rgba(14,26,53,0.08)] hover:shadow-[0_22px_42px_-14px_rgba(14,26,53,0.16)] flex flex-col transition-all duration-300"
            >
              {/* Contenedor de Imagen */}
              <div className="relative h-[185px] sm:h-[195px] w-full overflow-hidden bg-slate-200">
                <img
                  src={step.image}
                  alt={step.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                />
                {/* Sutil viñeta de contraste en hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1329]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Contenido Textual */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between relative">
                <div>
                  {/* Número de Paso en tono coral suave */}
                  <span className="block text-[26px] sm:text-[28px] font-extrabold leading-none tracking-tight text-[#F3B6B9] group-hover:text-[#D11D27] transition-colors duration-300 mb-3">
                    {step.number}
                  </span>

                  {/* Título de la Tarjeta */}
                  <h3 className="text-[17px] sm:text-[18px] font-extrabold text-[#0E1A35] leading-snug tracking-tight mb-2.5">
                    {step.title}
                  </h3>

                  {/* Descripción */}
                  <p className="text-[13px] sm:text-[13.5px] text-[#52627A] leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Barra inferior interactiva */}
                <div className="mt-5 pt-1">
                  <div className="h-[2.5px] w-8 group-hover:w-14 bg-[#D11D27]/30 group-hover:bg-[#D11D27] rounded-full transition-all duration-300" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}