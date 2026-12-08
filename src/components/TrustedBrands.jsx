import { motion } from "framer-motion";

import bachocoLogo from "../assets/brands/bachoco.png";
import posadasLogo from "../assets/brands/posadas.png";
import hiltonLogo from "../assets/brands/hilton.png";
import imssLogo from "../assets/brands/imss.png";
import galeniaLogo from "../assets/brands/galenia.png";
import amerimedLogo from "../assets/brands/amerimed.png";
import riuLogo from "../assets/brands/riu.png";
import westinLogo from "../assets/brands/westin.png";

const brands = [
  { name: "Bachoco", sector: "Agroindustria", src: bachocoLogo },
  { name: "Posadas", sector: "Hospitalidad", src: posadasLogo },
  { name: "Hilton", sector: "Hotelería", src: hiltonLogo },
  { name: "IMSS", sector: "Sector Salud", src: imssLogo },
  { name: "Galenia Hospital", sector: "Hospitales", src: galeniaLogo },
  { name: "Amerimed Hospitals", sector: "Hospitales", src: amerimedLogo },
  { name: "RIU Hotels & Resorts", sector: "Hotelería", src: riuLogo },
  { name: "The Westin", sector: "Hotelería", src: westinLogo },
];

function BrandCard({ brand }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group relative shrink-0 w-[170px] sm:w-[190px] h-[84px] bg-white rounded-2xl border border-slate-200/80 shadow-[0_6px_24px_-8px_rgba(14,26,53,0.08)] hover:shadow-[0_14px_32px_-8px_rgba(14,26,53,0.16)] hover:border-[#0E1A35]/20 px-5 flex items-center justify-center transition-all duration-300"
      title={`${brand.name} — ${brand.sector}`}
    >
      {/* Línea superior sutil de acento en hover */}
      <span className="absolute top-0 inset-x-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D11D27] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <img
        src={brand.src}
        alt={brand.name}
        loading="lazy"
        className="max-h-10 sm:max-h-11 max-w-full w-auto object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
      />
    </motion.div>
  );
}

export default function TrustedBrands() {
  const repeatedBrands = [...brands, ...brands];

  return (
    <section
      id="alianzas"
      aria-label="Empresas, hospitales y grupos hoteleros"
      className="relative bg-[#F4F6F9] py-12 sm:py-14 border-y border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado replicado de la referencia */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          <p className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#52627A]">
            Empresas, hospitales y grupos hoteleros que respaldan su operación con Power Solutions
          </p>
        </motion.div>

        {/* Contenedor con máscaras laterales y carrusel continuo */}
        <div className="relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#F4F6F9] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#F4F6F9] to-transparent z-10" />

          <motion.div
            className="flex items-center gap-4 sm:gap-5 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 32,
                ease: "linear",
              },
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {repeatedBrands.map((brand, idx) => (
              <BrandCard key={`${brand.name}-${idx}`} brand={brand} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}