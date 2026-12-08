import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, ChevronDown, ShieldCheck, CheckCircle2 } from "lucide-react";
import heroBg from "../assets/background-hero.png";

export default function Hero({ formRef, selectedSolution, quotePreset }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Estado Paso 1 (valores iniciales idénticos a la imagen 1)
  const [quoteData, setQuoteData] = useState({
    alcance: "Solo Suministro de Equipo",
    solucion: "Planta de Emergencia",
    capacidad: "Requiero cálculo de carga",
    combustible: "Por definir",
    etapa: "En obra / Licitación",
    // Estado Paso 2
    nombre: "",
    empresa: "",
    whatsapp: "",
    ciudad: "",
  });

  const handleSelect = (field, value) => {
    setQuoteData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Mapeo limpio para el resumen del Paso 2
  const getSolucionSummary = () => {
    if (quoteData.solucion === "Integral (Ambas)") return "Integral (Planta + UPS)";
    return quoteData.solucion;
  };

  const getEtapaSummary = () => {
    if (quoteData.etapa === "En obra / Licitación") return "Obra nueva / Expansión";
    return quoteData.etapa;
  };

  useEffect(() => {
    if (selectedSolution) {
      setQuoteData((prev) => ({ ...prev, solucion: selectedSolution }));
      setStep(1);
      setSubmitted(false);
    }
  }, [selectedSolution]);

  useEffect(() => {
    if (quotePreset && Object.keys(quotePreset).length > 0) {
      setQuoteData((prev) => ({ ...prev, ...quotePreset }));
      setStep(1);
      setSubmitted(false);
    }
  }, [quotePreset]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0A1329] pt-28 pb-16 lg:pt-32 lg:pb-20 flex items-center">
      {/* Imagen de fondo industrial */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Overlay oscuro general derecho */}
      <div className="absolute inset-0 bg-[#0A1329]/55" />
      {/* Overlay azul marino profundo con corte diagonal izquierdo */}
      <div className="absolute inset-0 bg-[#0A1329]/92 hero-diagonal-overlay" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* COLUMNA IZQUIERDA: Copy y Métricas */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-white space-y-6"
          >
            {/* Badge Superior */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[12px] font-medium text-slate-200 tracking-wide">
                Stock en 6 días <span className="mx-1 text-slate-400">•</span> Cobertura Nacional
              </span>
            </div>

            {/* Título H1 */}
            <h1 className="text-[40px] sm:text-[52px] xl:text-[60px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Proyectos Eléctricos
              <br />
              <span className="bg-gradient-to-r from-white via-[#FFFFFF]/85 to-[#D11D27] bg-clip-text text-transparent">
                Llave en Mano
              </span>
              <span className="text-[#D11D27]">.</span>
            </h1>

            {/* Subtítulo */}
            <p className="text-[15.5px] sm:text-[17px] text-slate-300 leading-relaxed max-w-[540px] font-normal">
              Ingeniería, suministro e instalación de{" "}
              <strong className="text-white font-bold">
                Plantas de Emergencia (20–3,600 kW)
              </strong>{" "}
              y <strong className="text-white font-bold">UPS Industriales</strong> sin retrasos en tu obra.
            </p>

            {/* 3 Píldoras de Confianza */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full text-[12.5px] font-medium text-slate-200">
                <span className="text-[#F87171] font-extrabold mr-1">+100 MW</span> Respaldados
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full text-[12.5px] font-medium text-slate-200">
                <span className="text-[#F87171] font-extrabold mr-1">15 Años</span> de Experiencia
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full text-[12.5px] font-medium text-slate-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Financiamiento y Leasing</span>
              </div>
            </div>
          </motion.div>

          {/* COLUMNA DERECHA: Tarjeta Formulario Cotizador */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full max-w-[475px] mx-auto lg:ml-auto"
          >
            <div className="bg-white rounded-[26px] p-6 sm:p-8 shadow-card border border-slate-100">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ESTADO DE CONFIRMACIÓN */
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#0E1A35]">
                      ¡Solicitud recibida!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-xs mx-auto">
                      Un ingeniero especialista analizará tu requerimiento ({quoteData.solucion}) y te contactará en menos de 60 minutos.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                      }}
                      className="mt-4 text-xs font-bold text-[#D11D27] hover:underline"
                    >
                      Cotizar otro proyecto
                    </button>
                  </motion.div>
                ) : step === 1 ? (
                  /* ================= PASO 1 DE 2 ================= */
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Header Paso 1 */}
                    <div className="flex items-center justify-end">
                      
                      <span className="bg-[#F4F6F9] text-[#0E1A35] text-[11px] font-bold px-3 py-1 rounded-full">
                        Paso 1 de 2
                      </span>
                    </div>

                    <h2 className="text-[24px] sm:text-[26px] font-extrabold text-[#0E1A35] tracking-tight leading-tight">
                      Cotiza tu proyecto
                    </h2>

                    {/* 1. ALCANCE */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                        1. ALCANCE
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Proyecto Llave en Mano", "Solo Suministro de Equipo"].map((item) => {
                          const active = quoteData.alcance === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => handleSelect("alcance", item)}
                              className={`py-2.5 px-3 rounded-full text-[11.5px] font-bold transition-all cursor-pointer border ${
                                active
                                  ? "bg-[#0E1A35] text-white border-[#0E1A35] shadow-xs"
                                  : "bg-white text-[#1E293B] border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. SOLUCIÓN / EQUIPO */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                        2. SOLUCIÓN / EQUIPO
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "Planta de Emergencia", label: "Planta de\nEmergencia" },
                          { id: "UPS Industrial", label: "UPS Industrial" },
                          { id: "Integral (Ambas)", label: "Integral (Ambas)" },
                        ].map((item) => {
                          const active = quoteData.solucion === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelect("solucion", item.id)}
                              className={`py-2.5 px-2 rounded-2xl text-[11px] font-bold leading-tight whitespace-pre-line transition-all cursor-pointer border ${
                                active
                                  ? "bg-white text-[#0E1A35] border-[#D11D27] ring-1 ring-[#D11D27]"
                                  : "bg-white text-[#1E293B] border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3. CAPACIDAD ESTIMADA */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                        3. CAPACIDAD ESTIMADA
                      </label>
                      <div className="relative">
                        <select
                          value={quoteData.capacidad}
                          onChange={(e) => handleSelect("capacidad", e.target.value)}
                          className="w-full appearance-none bg-[#F4F6F9] border border-slate-200/80 text-[#0E1A35] text-[12.5px] font-semibold rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:border-[#0E1A35] cursor-pointer"
                        >
                          <option value="Requiero cálculo de carga">Requiero cálculo de carga</option>
                          <option value="20 kW - 100 kW">20 kW – 100 kW</option>
                          <option value="100 kW - 500 kW">100 kW – 500 kW</option>
                          <option value="500 kW - 1,500 kW">500 kW – 1,500 kW</option>
                          <option value="1,500 kW - 3,600 kW">1,500 kW – 3,600 kW</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* 4. COMBUSTIBLE */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                        4. COMBUSTIBLE
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {["Diésel", "Gas Nat.", "Gas LP", "Por definir"].map((item) => {
                          const active = quoteData.combustible === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => handleSelect("combustible", item)}
                              className={`py-2 px-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                                active
                                  ? "bg-[#D11D27] text-white border-[#D11D27]"
                                  : "bg-white text-[#1E293B] border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* ETAPA DEL PROYECTO */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                        ETAPA DEL PROYECTO
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Urgente", "En obra / Licitación", "Planeación"].map((item) => {
                          const active = quoteData.etapa === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => handleSelect("etapa", item)}
                              className={`py-2 px-2 rounded-full text-[11px] font-bold transition-all cursor-pointer border truncate ${
                                active
                                  ? "bg-[#0E1A35] text-white border-[#0E1A35]"
                                  : "bg-white text-[#1E293B] border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Botón Continuar */}
                    <div className="pt-2">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full bg-[#0E1A35] hover:bg-[#16264b] text-white font-bold text-[13.5px] py-3.5 rounded-full flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                      >
                        <span>Continuar a mis datos</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  /* ================= PASO 2 DE 2 (IMAGEN 2) ================= */
                  <motion.form
                    key="step2"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Header Paso 2 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D11D27]" />
                        <span className="text-[10.5px] font-extrabold tracking-wider text-[#D11D27] uppercase">
                          HABLA CON UN INGENIERO EN &lt; 60 MIN
                        </span>
                      </div>
                      <span className="bg-[#F4F6F9] text-[#0E1A35] text-[11px] font-bold px-3 py-1 rounded-full">
                        Paso 2 de 2
                      </span>
                    </div>

                    <h2 className="text-[24px] sm:text-[26px] font-extrabold text-[#0E1A35] tracking-tight leading-tight">
                      Configura tu proyecto
                    </h2>

                    {/* Caja de Resumen Editable */}
                    <div className="bg-[#F4F6F9] border border-slate-200/70 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                      <div className="text-left space-y-0.5">
                        <p className="text-[12px] font-extrabold text-[#0E1A35]">
                          {quoteData.alcance} • {getSolucionSummary()}
                        </p>
                        <p className="text-[11.5px] text-slate-500 font-medium leading-snug">
                          {quoteData.capacidad} • {quoteData.combustible} • {getEtapaSummary()}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="shrink-0 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#D11D27] hover:text-[#B3151E] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                    </div>

                    {/* Inputs de Contacto */}
                    <div className="space-y-3 pt-1">
                      <input
                        type="text"
                        required
                        placeholder="Nombre y apellido *"
                        value={quoteData.nombre}
                        onChange={(e) => handleSelect("nombre", e.target.value)}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-[13px] text-[#0E1A35] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E1A35] transition-colors"
                      />

                      <input
                        type="text"
                        required
                        placeholder="Empresa o Constructora *"
                        value={quoteData.empresa}
                        onChange={(e) => handleSelect("empresa", e.target.value)}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-[13px] text-[#0E1A35] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E1A35] transition-colors"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="tel"
                          required
                          placeholder="WhatsApp directo *"
                          value={quoteData.whatsapp}
                          onChange={(e) => handleSelect("whatsapp", e.target.value)}
                          className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-[13px] text-[#0E1A35] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E1A35] transition-colors"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Ciudad / Estado *"
                          value={quoteData.ciudad}
                          onChange={(e) => handleSelect("ciudad", e.target.value)}
                          className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-[13px] text-[#0E1A35] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0E1A35] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Botón Principal Rojo */}
                    <div className="pt-1">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full bg-[#D11D27] hover:bg-[#B3151E] text-white font-bold text-[14px] py-3.5 rounded-full flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#D11D27]/25 cursor-pointer"
                      >
                        <span>Hablar con un ingeniero</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Enlace directo WhatsApp Business */}
                    <div className="text-center pt-1">
                      <a
                        href={`https://wa.me/525516865241?text=${encodeURIComponent(
                          `Hola Power Solutions, necesito cotizar: ${quoteData.alcance} - ${quoteData.solucion} (${quoteData.capacidad}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[12px] font-bold text-[#1E9E5A] hover:underline"
                      >
                        ¿Urgente? Escríbenos directo por WhatsApp Business
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}