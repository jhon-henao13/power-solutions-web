import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import sector1Img from "../assets/critical-sectors/1.webp";
import sector2Img from "../assets/critical-sectors/2.webp";
import sector3Img from "../assets/critical-sectors/3.webp";
import sector4Img from "../assets/critical-sectors/4.webp";
import sector5Img from "../assets/critical-sectors/5.webp";
import sector6Img from "../assets/critical-sectors/6.webp";

const sectors = [
  {
    id: "constructoras",
    eyebrow: "CONSTRUCTORAS Y DESARROLLADORES",
    title: "Ejecución llave en mano sin retrasos en tu entrega de obra.",
    image: sector1Img,
    alt: "Cimentación y grúas en obra de construcción",
    featuredBadges: [
      { label: "ESPECIALIDAD PRINCIPAL", variant: "primary" },
      { label: "RETIE & DC-3", variant: "glass" },
      { label: "Llave en Mano", variant: "glass" },
    ],
    quotePreset: {
      alcance: "Proyecto Llave en Mano",
      etapa: "En obra / Licitación",
    },
    layoutClass: "lg:col-span-7 min-h-[270px] sm:min-h-[300px]",
    featuredAction: true,
  },
  {
    id: "manufactura",
    eyebrow: "MANUFACTURA Y PROCESOS",
    title: "Evita paros en líneas CNC y maquinaria de alta precisión.",
    image: sector2Img,
    alt: "Línea de manufactura y procesos industriales",
    quotePreset: {
      alcance: "Proyecto Llave en Mano",
      solucion: "Planta de Emergencia",
    },
    layoutClass: "lg:col-span-5 min-h-[270px] sm:min-h-[300px]",
  },
  {
    id: "hospitales",
    eyebrow: "HOSPITALES Y HOTELERÍA",
    title: "Respaldo silencioso y automático para operación 24/7.",
    image: sector3Img,
    alt: "Pasillo hospitalario con iluminación continua",
    quotePreset: {
      alcance: "Proyecto Llave en Mano",
      solucion: "Integral (Ambas)",
    },
    layoutClass: "lg:col-span-4 min-h-[235px] sm:min-h-[255px]",
  },
  {
    id: "datacenters",
    eyebrow: "CENTROS DE DATOS",
    title: "UPS modulares Hot Swap con factor de potencia 1.0.",
    image: sector4Img,
    alt: "Racks y servidores en centro de datos",
    quotePreset: {
      solucion: "UPS Industrial",
    },
    layoutClass: "lg:col-span-4 min-h-[235px] sm:min-h-[255px]",
  },
  {
    id: "stacked",
    layoutClass: "lg:col-span-4 flex flex-col gap-5 min-h-[235px] sm:min-h-[255px]",
    children: [
      {
        id: "agroindustria",
        eyebrow: "AGROINDUSTRIA",
        title: "Protege cuartos fríos y cosechas en todo el país.",
        image: sector5Img,
        alt: "Infraestructura de agroindustria y cadena de frío",
        quotePreset: {
          solucion: "Planta de Emergencia",
          etapa: "Urgente",
        },
        compact: true,
      },
      {
        id: "residencial",
        eyebrow: "RESIDENCIAL DE LUJO",
        title: "Energía automática, silenciosa y discreta.",
        image: sector6Img,
        alt: "Residencia moderna con iluminación arquitectónica",
        quotePreset: {
          solucion: "Planta de Emergencia",
          combustible: "Gas Nat.",
        },
        compact: true,
      },
    ],
  },
];

function SectorCard({ item, onSelectSector, className = "", index = 0 }) {
  const isCompact = Boolean(item.compact);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onSelectSector?.(item.quotePreset)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectSector?.(item.quotePreset);
        }
      }}
      className={`group relative rounded-[24px] overflow-hidden bg-[#0A1329] border border-slate-900/10 shadow-[0_14px_34px_-14px_rgba(10,19,41,0.28)] hover:shadow-[0_24px_48px_-14px_rgba(10,19,41,0.42)] cursor-pointer select-none transition-all duration-300 ${className}`}
    >
      {/* Fotografía de fondo con zoom suave */}
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Degradado direccional para máxima legibilidad */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          isCompact
            ? "bg-gradient-to-r from-[#0A1329]/90 via-[#0A1329]/40 to-[#0A1329]/25 group-hover:via-[#0A1329]/60"
            : "bg-gradient-to-t from-[#0A1329]/95 via-[#0A1329]/50 to-[#0A1329]/20 group-hover:via-[#0A1329]/65"
        }`}
      />

      {/* Contenido superior (badges de especialidad en tarjeta principal) */}
      {item.featuredBadges && (
        <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center gap-2">
          {item.featuredBadges.map((badge) => (
            <span
              key={badge.label}
              className={`text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full ${
                badge.variant === "primary"
                  ? "bg-[#D11D27] text-white shadow-sm"
                  : "bg-[#0A1329]/65 backdrop-blur-md text-slate-100 border border-white/15"
              }`}
            >
              {badge.label}
            </span>
          ))}
        </div>
      )}

      {/* Contenido inferior + Botón circular de flecha */}
      <div
        className={`relative z-10 h-full flex items-end justify-between gap-4 ${
          isCompact ? "p-4 sm:px-5 sm:py-4" : "p-5 sm:p-7"
        } ${item.featuredBadges ? "!h-auto pt-14 sm:pt-20" : ""}`}
      >
        <div className="space-y-1 max-w-[440px]">
          <span className="block text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#F59E9B]">
            {item.eyebrow}
          </span>

          <h3
            className={`font-extrabold text-white tracking-tight leading-[1.18] ${
              isCompact
                ? "text-[14.5px] sm:text-[15.5px]"
                : item.featuredAction
                ? "text-[20px] sm:text-[24px]"
                : "text-[18px] sm:text-[20px]"
            }`}
          >
            {item.title}
          </h3>
        </div>

        {/* Botón circular */}
        <span
          aria-hidden="true"
          className={`shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
            item.featuredAction
              ? "w-10 h-10 bg-white text-[#0E1A35] group-hover:bg-[#D11D27] group-hover:text-white shadow-md"
              : "w-9 h-9 bg-white/15 backdrop-blur-md border border-white/20 text-white group-hover:bg-white group-hover:text-[#0E1A35]"
          }`}
        >
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

export default function CriticalSectors({ onSelectSector }) {
  return (
    <section
      id="sectores"
      className="relative bg-white py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de Sección */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4 mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center bg-[#FDECEC] px-3.5 py-1.5 rounded-full">
            <span className="text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.12em] text-[#D11D27] uppercase">
              SECTORES CRÍTICOS
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-extrabold text-[#0E1A35] leading-[1.08] tracking-[-0.025em]">
            Donde detenerse no es opción
            <span className="text-[#D11D27]">.</span>
          </h2>
        </motion.div>

        {/* Bento Grid Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {sectors.map((sector, index) => {
            if (sector.id === "stacked") {
              return (
                <div key={sector.id} className={sector.layoutClass}>
                  {sector.children.map((subItem, subIdx) => (
                    <SectorCard
                      key={subItem.id}
                      item={subItem}
                      index={index + subIdx}
                      onSelectSector={onSelectSector}
                      className="flex-1 min-h-[125px] sm:min-h-[122px]"
                    />
                  ))}
                </div>
              );
            }

            return (
              <SectorCard
                key={sector.id}
                item={sector}
                index={index}
                onSelectSector={onSelectSector}
                className={sector.layoutClass}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}