import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Muestra una invitación sutil a los 4 segundos si el usuario no la ha cerrado
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const phoneNumber = "525516865241";
  const defaultMessage = encodeURIComponent(
    "Hola Power Solutions, me gustaría recibir asesoría técnica sobre Plantas de Emergencia / UPS."
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
      {/* Burbuja interactiva de mensaje */}
      <AnimatePresence>
        {showTooltip && !dismissed && (
          <motion.div
            initial={{ opacity: 0, x: 15, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.92 }}
            className="hidden sm:flex items-center gap-2.5 bg-white text-[#0E1A35] pl-4 pr-2.5 py-2.5 rounded-2xl shadow-xl border border-slate-100"
          >
            <div className="text-left">
              <p className="text-[11px] font-extrabold text-[#1E9E5A] uppercase tracking-wider">
                Ingeniería en línea
              </p>
              <p className="text-[12.5px] font-semibold text-[#0E1A35]">
                ¿Cotizamos tu planta o UPS?
              </p>
            </div>
            <button
              onClick={() => {
                setShowTooltip(false);
                setDismissed(true);
              }}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              aria-label="Cerrar mensaje"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón Circular Verde WhatsApp */}
      <motion.a
        href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onMouseEnter={() => !dismissed && setShowTooltip(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.45)] cursor-pointer group"
      >
        {/* Anillo de pulso animado */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* Ícono SVG oficial de WhatsApp */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.58-1.726a12.74 12.74 0 0 0 6.324 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.386h-.004a10.58 10.58 0 0 1-5.394-1.476l-.386-.23-3.904 1.024 1.042-3.806-.252-.4a10.558 10.558 0 0 1-1.62-5.648c0-5.844 4.756-10.6 10.604-10.6 2.832 0 5.494 1.104 7.496 3.106a10.533 10.533 0 0 1 3.102 7.498c0 5.846-4.756 10.532-10.684 10.532zm5.816-7.942c-.318-.16-1.886-.93-2.178-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.886-.77 2.152-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
        </svg>
      </motion.a>
    </div>
  );
}