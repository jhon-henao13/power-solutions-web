import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, Wrench, Plus } from "lucide-react";

import industronicLogo from "../assets/tech-alliances/industronic.png";
import leroySomerLogo from "../assets/tech-alliances/leroy-somer.png";
import listerPetterLogo from "../assets/tech-alliances/lister-petter.png";
import stamfordLogo from "../assets/tech-alliances/stamford.png";
import schneiderLogo from "../assets/tech-alliances/schneider.png";

const primaryPartners = [
  {
    id: "industronic",
    name: "Industronic",
    logo: industronicLogo,
    badge: "DISTRIBUIDOR ELITE",
    role: "Sistemas UPS Industriales",
  },
  {
    id: "cummins",
    name: "Cummins",
    logo: null, // Reemplazar por cumminsLogo si agregas cummins.png en tech-alliances/
    role: "Motores y Generación",
  },
  {
    id: "leroy-somer",
    name: "Leroy-Somer",
    logo: leroySomerLogo,
    role: "Alternadores Industriales",
  },
  {
    id: "lister-petter",
    name: "Lister Petter",
    logo: listerPetterLogo,
    role: "Motores Diésel",
  },
];

const secondaryPartners = [
  {
    id: "stamford",
    name: "Stamford",
    placeholderLabel: "+ Subir logo: Stamford",
    logo: stamfordLogo,
  },
  {
    id: "schneider",
    name: "Schneider Electric",
    placeholderLabel: "+ Subir logo: Schneider Electric",
    logo: schneiderLogo,
  },
  {
    id: "victory",
    name: "Victory",
    placeholderLabel: "+ Subir logo: Victory",
    logo: null,
  },
];

const complianceCards = [
  {
    id: "repse",
    title: "Registro REPSE",
    description: "Cumplimiento laboral listo para ingreso inmediato a obra.",
    icon: ShieldCheck,
    iconBg: "bg-[#0E1A35] text-white",
  },
  {
    id: "dc3",
    title: "Constancias DC-3 (STPS)",
    description: "Personal capacitado en seguridad e instalaciones críticas.",
    icon: AlertTriangle,
    iconBg: "bg-[#D11D27] text-white",
  },
  {
    id: "cummins-techs",
    title: "Técnicos Certificados Cummins",
    description: "Especialistas en puesta en marcha, diagnóstico y servicio.",
    icon: Wrench,
    iconBg: "bg-[#0E1A35] text-white",
  },
];

export default function TechAlliances() {
  return (
    <section
      id="alianzas"
      className="relative bg-[#F4F6F9] py-20 sm:py-24 lg:py-28 border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado Centrado */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-11 sm:mb-13"
        >
          <p className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D11D27] mb-2.5">
            ALIANZAS TECNOLÓGICAS
          </p>
          <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold text-[#0E1A35] tracking-[-0.025em] leading-[1.12]">
            Respaldo de fabricantes líderes
          </h2>
        </motion.div>

        {/* Fila 1: 4 Tarjetas Principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-4 sm:mb-5"
        >
          {primaryPartners.map((partner) => (
            <motion.div
              key={partner.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-[112px] sm:h-[120px] bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_-10px_rgba(14,26,53,0.07)] hover:shadow-[0_16px_34px_-10px_rgba(14,26,53,0.14)] hover:border-[#0E1A35]/20 px-6 flex flex-col items-center justify-center transition-all duration-300"
            >
              <span className="absolute top-0 inset-x-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D11D27] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-h-10 sm:max-h-11 max-w-[165px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                /* Marca tipográfica limpia para Cummins cuando no hay PNG adicional */
                <span className="text-[24px] sm:text-[26px] font-black italic tracking-tight text-[#D11D27] select-none transition-transform duration-300 group-hover:scale-105">
                  {partner.name}
                </span>
              )}

              {partner.badge && (
                <span className="mt-2 bg-[#E8EEF8] text-[#2B4C7E] text-[9px] font-extrabold uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-full">
                  {partner.badge}
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Fila 2: 3 Tarjetas Secundarias (Stamford, Schneider Electric, Victory) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-7 sm:mb-8"
        >
          {secondaryPartners.map((item) => {
            const hasLogo = Boolean(item.logo);
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={`group h-[64px] sm:h-[68px] rounded-2xl px-5 flex items-center justify-center transition-all duration-300 ${
                  hasLogo
                    ? "bg-white border border-slate-200/80 shadow-[0_6px_20px_-10px_rgba(14,26,53,0.07)] hover:shadow-[0_14px_28px_-10px_rgba(14,26,53,0.14)] hover:border-[#0E1A35]/20"
                    : "bg-[#F8FAFC] border border-dashed border-slate-300/90 hover:border-[#0E1A35]/40 hover:bg-white"
                }`}
              >
                {hasLogo ? (
                  <img
                    src={item.logo}
                    alt={item.name}
                    loading="lazy"
                    className="max-h-7 sm:max-h-8 max-w-[155px] w-auto object-contain opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12px] font-bold text-[#64748B] group-hover:text-[#0E1A35] transition-colors">
                    <Plus className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#D11D27] transition-colors" />
                    <span>{item.placeholderLabel.replace("+ ", "")}</span>
                  </span>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Fila 3: 3 Tarjetas de Cumplimiento y Certificación */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          {complianceCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_-10px_rgba(14,26,53,0.07)] hover:shadow-[0_16px_34px_-10px_rgba(14,26,53,0.14)] hover:border-[#0E1A35]/20 p-5 sm:p-6 flex items-center gap-4 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                <div className="space-y-1 text-left">
                  <h3 className="text-[14.5px] sm:text-[15px] font-extrabold text-[#0E1A35] leading-snug tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-[11.5px] sm:text-[12px] text-[#52627A] leading-relaxed font-medium">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}