import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function Gracias({ leadData, onBackHome }) {
  return (
    <section className="min-h-screen bg-[#0A1329] text-white flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full bg-white rounded-[26px] p-8 text-[#0E1A35] shadow-2xl space-y-5 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          ¡Gracias! Recibimos tu solicitud
        </h1>

        <p className="text-sm text-slate-600">
          Nuestro equipo de ingeniería ya recibió tu requerimiento y te contactará a la brevedad.
        </p>

        {leadData && (
          <div className="bg-[#F4F6F9] border border-slate-200/80 rounded-2xl p-4 text-left text-xs space-y-1.5">
            <p><span className="font-bold">Solución:</span> {leadData.solucion}</p>
            <p><span className="font-bold">Alcance:</span> {leadData.alcance}</p>
            <p><span className="font-bold">Capacidad / Combustible:</span> {leadData.capacidad} · {leadData.combustible}</p>
            <p><span className="font-bold">Etapa:</span> {leadData.etapa}</p>
            {leadData.nombre && <p><span className="font-bold">Contacto:</span> {leadData.nombre} ({leadData.empresa})</p>}
          </div>
        )}

        <button
          type="button"
          onClick={onBackHome}
          className="w-full bg-[#0E1A35] hover:bg-[#16264b] text-white font-bold text-sm py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </button>
      </div>
    </section>
  );
}