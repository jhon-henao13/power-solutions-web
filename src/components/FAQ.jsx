import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const faqs = [
  {
    id: "llave-en-mano",
    question: "¿Qué incluye un proyecto eléctrico llave en mano?",
    answer:
      "Nos encargamos de principio a fin: levantamiento y cálculo de cargas, suministro del equipo (planta y/o UPS), ingeniería y caseta acústica ergonómica, obra civil, maniobras, instalación eléctrica, transferencia automática y pruebas con banco de carga certificadas en sitio.",
  },
  {
    id: "tiempos-entrega",
    question: "¿Cuál es el tiempo estimado de entrega e instalación?",
    answer:
      "En equipos de alta rotación con existencia en inventario la entrega es ágil (stock disponible en 6 días); en proyectos a la medida o de alta capacidad, el cronograma se define desde la ingeniería inicial para cumplir sin retrasos en tu obra.",
  },
  {
    id: "cobertura-nacional",
    question: "¿Atienden proyectos en toda la República Mexicana?",
    answer:
      "Sí, vendemos e instalamos proyectos llave en mano en todo México. Las pólizas directas de mantenimiento se coordinan conforme a la ubicación del sitio y cobertura de servicio técnico especializado.",
  },
  {
    id: "costo-levantamiento",
    question: "¿Tiene costo el levantamiento técnico en sitio?",
    answer:
      "En CDMX la visita técnica no tiene costo. Para levantamientos fuera de la zona metropolitana únicamente se consideran los viáticos o logística de traslado según la ubicación del proyecto.",
  },
  {
    id: "garantias-mantenimiento",
    question: "¿Cómo funcionan las garantías y pólizas de mantenimiento?",
    answer:
      "Todas las garantías se atienden directamente con Power Solutions: 1 año o 1,000 horas en plantas de emergencia (extensible +1 año) y 2 años en sistemas UPS industriales con respaldo de centros de servicio y técnicos certificados.",
  },
];

function FaqItem({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`rounded-[18px] bg-white border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-[#0E1A35]/25 shadow-[0_14px_30px_-12px_rgba(14,26,53,0.14)]"
          : "border-slate-200/80 shadow-[0_6px_20px_-10px_rgba(14,26,53,0.06)] hover:border-slate-300"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
      >
        <span className="text-[14.5px] sm:text-[15.5px] font-extrabold text-[#0E1A35] group-hover:text-[#D11D27] transition-colors leading-snug tracking-tight">
          {item.question}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isOpen
              ? "bg-[#FDECEC] text-[#D11D27]"
              : "bg-slate-100/80 text-[#64748B] group-hover:text-[#0E1A35]"
          }`}
        >
          <Plus className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[13px] sm:text-[13.5px] text-[#52627A] leading-relaxed font-medium border-t border-slate-100/90">
              <p className="pt-3">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  // Mantiene la primera pregunta abierta o permite alternar libremente
  const [openId, setOpenId] = useState(faqs[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappUrl = `https://wa.me/525516865241?text=${encodeURIComponent(
    "Hola Power Solutions, cuento con planos o cuadro de cargas y quiero hablar con un ingeniero."
  )}`;

  return (
    <section
      id="faq"
      aria-label="Preguntas frecuentes"
      className="relative bg-[#F4F6F9] py-20 sm:py-24 lg:py-28 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* COLUMNA IZQUIERDA: Título + Tarjeta WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6 lg:sticky lg:top-28"
          >
            <div className="space-y-3">
              <p className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#D11D27]">
                PREGUNTAS FRECUENTES
              </p>

              <h2 className="text-[32px] sm:text-[38px] lg:text-[40px] font-extrabold text-[#0E1A35] tracking-[-0.025em] leading-[1.1]">
                Resuelve dudas antes de cotizar
              </h2>
            </div>

            {/* Tarjeta de Asesoría con Planos / Cuadro de Cargas */}
            <div className="bg-white rounded-[22px] p-6 border border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(14,26,53,0.08)] space-y-4 max-w-[390px]">
              <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#0E1A35] tracking-tight leading-snug">
                ¿Ya cuentas con planos o cuadro de cargas?
              </h3>

              <p className="text-[12.5px] sm:text-[13px] text-[#52627A] leading-relaxed font-medium">
                Compártenos tu proyecto por WhatsApp y un{" "}
                <strong className="text-[#0E1A35] font-bold">ingeniero</strong>{" "}
                responde en menos de 1 hora.
              </p>

              <div className="pt-1">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group/wa inline-flex items-center gap-2 bg-[#169C4E] hover:bg-[#128442] text-white font-bold text-[12.5px] sm:text-[13px] px-4 py-2 rounded-full shadow-md shadow-[#169C4E]/20 transition-colors"
                >
                  <span>WhatsApp · 55 1686 5241</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/wa:translate-x-0.5" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* COLUMNA DERECHA: Lista de Preguntas Acordeón */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map((item, idx) => (
              <FaqItem
                key={item.id}
                item={item}
                index={idx}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}