"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { useUser } from "@/hooks/useUser";
import Icon from "@/components/common/Icon";

// Variantes para la animación de entrada escalonada
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 14 } },
};

// Datos simulados de facturas/documentos auditados
const MOCK_DOCUMENTS = [
  { id: "FAC-2026-0045", emisor: "Servicios Integrales S.A.", monto: 185000, riesgo: 0.4, estado: "Aprobado", badge: "badge-success", fecha: "Hoy, 10:45 AM" },
  { id: "FAC-2026-0044", emisor: "Constructora del Norte", monto: 924000, riesgo: 4.8, estado: "En Revisión", badge: "badge-warning", fecha: "Ayer, 04:12 PM" },
  { id: "FAC-2026-0043", emisor: "Distribuidora EDR", monto: 45000, riesgo: 0.1, estado: "Aprobado", badge: "badge-success", fecha: "14 Jul 2026" },
  { id: "FAC-2026-0042", emisor: "Tecnología Avanzada S.C.", monto: 1250000, riesgo: 14.5, estado: "Riesgo Alto", badge: "badge-error", fecha: "13 Jul 2026" },
  { id: "FAC-2026-0041", emisor: "Papelería y Oficina Central", monto: 12500, riesgo: 0.8, estado: "Aprobado", badge: "badge-success", fecha: "12 Jul 2026" },
];

export default function Home() {
  const { user } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("todos");
  const [auditType, setAuditType] = useState("iva");
  const [description, setDescription] = useState("");
  const [isAuditing, setIsAuditing] = useState(false);

  // Filtrado de documentos según la pestaña activa y término de búsqueda
  const filteredDocs = MOCK_DOCUMENTS.filter((doc) => {
    const matchesSearch =
      doc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.emisor.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === "todos") return true;
    if (activeTab === "riesgo") return doc.riesgo >= 4.0;
    if (activeTab === "aprobados") return doc.estado === "Aprobado";
    return true;
  });

  const handleStartAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
      setDescription("");
      alert("¡Auditoría Express procesada con éxito! Revisa la bitácora en unos minutos.");
    }, 1800);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 font-sans max-w-7xl mx-auto"
    >
      {/* 1. SECCIÓN BANNER DE BIENVENIDA (FLEX / ALERTAS) */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-primary font-display font-bold uppercase tracking-widest block mb-1">
            Plataforma de Auditoría
          </span>
          <h1 className="text-3xl font-display font-extrabold tracking-tight text-base-content">
            Control de Mando Principal
          </h1>
          <p className="text-sm text-base-content/60">
            Analizando la empresa <span className="text-primary font-semibold">{user.activeCompany.name}</span>
          </p>
        </div>

        {/* Alerta de Estado Semántica de daisyUI */}
        <div className="alert alert-info py-2.5 px-4 shadow-sm w-full md:w-auto flex items-center gap-3">
          <span className="material-symbols-rounded text-info-content text-xl">shield_with_heart</span>
          <div className="text-xs text-info-content font-medium">
            Respaldos SAT sincronizados. <strong>Protección Activa</strong>
          </div>
        </div>
      </motion.div>

      {/* 2. COMPONENTE DE ESTADÍSTICAS GENERALES (stats de daisyUI) */}
      <motion.div variants={itemVariants}>
        <div className="stats stats-vertical lg:stats-horizontal shadow-lg bg-base-200 border border-base-300 w-full rounded-box">
          <div className="stat">
            <div className="stat-figure text-primary">
              <span className="material-symbols-rounded text-3xl">description</span>
            </div>
            <div className="stat-title text-xs font-bold uppercase tracking-wider text-base-content/50">Facturas Analizadas</div>
            <div className="stat-value text-primary font-display text-3xl my-1">14,820</div>
            <div className="stat-desc text-xs text-base-content/60">
              <span className="text-success font-semibold">↑ +12.3%</span> respecto al mes anterior
            </div>
          </div>

          <div className="stat">
            <div className="stat-figure text-secondary">
              <span className="material-symbols-rounded text-3xl">security</span>
            </div>
            <div className="stat-title text-xs font-bold uppercase tracking-wider text-base-content/50">Índice de Riesgo</div>
            <div className="stat-value text-secondary font-display text-3xl my-1">0.85%</div>
            <div className="stat-desc text-xs text-base-content/60">
              Ubicado en rango <span className="badge badge-success badge-sm text-[10px] font-bold text-success-content">SEGURO</span>
            </div>
          </div>

          <div className="stat">
            <div className="stat-figure text-warning">
              <span className="material-symbols-rounded text-3xl">gavel</span>
            </div>
            <div className="stat-title text-xs font-bold uppercase tracking-wider text-base-content/50">Requerimientos SAT</div>
            <div className="stat-value text-warning font-display text-3xl my-1">0</div>
            <div className="stat-desc text-xs text-base-content/60">
              Sin notificaciones pendientes hoy
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. CONTENEDOR PRINCIPAL: BITÁCORA Y FORMULARIO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* BITÁCORA DE FACTURAS (2 COLUMNAS DE ANCHO) */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
          <div className="card bg-base-200 border border-base-300 shadow-md rounded-box">
            <div className="card-body p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                  <h2 className="card-title text-lg font-bold text-base-content">Bitácora de Transacciones</h2>
                  <p className="text-xs text-base-content/60">Historial reciente de documentos y nivel de auditoría</p>
                </div>
                
                {/* Selector de pestañas semántico de daisyUI */}
                <div role="tablist" className="tabs tabs-boxed bg-base-300/40 p-1">
                  <a 
                    role="tab" 
                    onClick={() => setActiveTab("todos")}
                    className={`tab tab-sm font-semibold rounded-btn ${activeTab === "todos" ? "tab-active" : "text-base-content/60"}`}
                  >
                    Todos
                  </a>
                  <a 
                    role="tab" 
                    onClick={() => setActiveTab("riesgo")}
                    className={`tab tab-sm font-semibold rounded-btn ${activeTab === "riesgo" ? "tab-active" : "text-base-content/60"}`}
                  >
                    Riesgos
                  </a>
                  <a 
                    role="tab" 
                    onClick={() => setActiveTab("aprobados")}
                    className={`tab tab-sm font-semibold rounded-btn ${activeTab === "aprobados" ? "tab-active" : "text-base-content/60"}`}
                  >
                    Aprobados
                  </a>
                </div>
              </div>

              {/* Barra de Filtros y Buscador */}
              <div className="relative w-full mb-4">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/40">
                  <span className="material-symbols-rounded text-lg">search</span>
                </span>
                <input
                  type="text"
                  placeholder="Buscar por ID de factura o emisor..."
                  className="input input-bordered input-md w-full pl-10 bg-base-100 rounded-btn"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Tabla Semántica de daisyUI */}
              <div className="overflow-x-auto w-full">
                <table className="table table-zebra w-full text-left">
                  <thead>
                    <tr className="border-b border-base-300">
                      <th className="font-bold text-xs uppercase text-base-content/60">Documento</th>
                      <th className="font-bold text-xs uppercase text-base-content/60">Emisor</th>
                      <th className="font-bold text-xs uppercase text-base-content/60 text-right">Monto</th>
                      <th className="font-bold text-xs uppercase text-base-content/60 text-center">Riesgo</th>
                      <th className="font-bold text-xs uppercase text-base-content/60 text-center">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocs.length > 0 ? (
                      filteredDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-base-300/30 transition-colors border-b border-base-300/40">
                          <td className="font-mono text-xs font-semibold py-3.5">
                            <span className="text-base-content">{doc.id}</span>
                            <span className="block text-[10px] text-base-content/40 font-normal font-sans mt-0.5">{doc.fecha}</span>
                          </td>
                          <td className="text-sm font-medium text-base-content max-w-[180px] truncate">{doc.emisor}</td>
                          <td className="text-sm font-semibold text-base-content text-right font-mono">
                            ${doc.monto.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="text-center font-semibold text-xs py-3.5">
                            <div className="flex flex-col items-center">
                              <span className={doc.riesgo >= 4.0 ? "text-error" : "text-success"}>
                                {doc.riesgo}%
                              </span>
                              <progress 
                                className={`progress w-12 h-1.5 mt-1 ${doc.riesgo >= 10.0 ? "progress-error" : doc.riesgo >= 4.0 ? "progress-warning" : "progress-success"}`} 
                                value={doc.riesgo} 
                                max="15"
                              />
                            </div>
                          </td>
                          <td className="text-center py-3.5">
                            <span className={`badge ${doc.badge} badge-sm font-bold uppercase tracking-wider text-[9px] px-2 py-0.5 h-auto`}>
                              {doc.estado}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center py-8 text-base-content/40 text-sm">
                          <span className="material-symbols-rounded text-3xl block mb-2 opacity-30">folder_open</span>
                          No se encontraron transacciones con los filtros activos.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>

        {/* NUEVA AUDITORÍA EXPRESS (1 COLUMNA DE ANCHO) */}
        <motion.div variants={itemVariants}>
          <div className="card bg-base-200 border border-base-300 shadow-md rounded-box h-full">
            <div className="card-body p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-rounded text-lg">bolt</span>
                  </div>
                  <h2 className="card-title text-lg font-bold text-base-content">Auditoría Express</h2>
                </div>
                <p className="text-xs text-base-content/60 mb-6">
                  Sube una factura en formato PDF o XML para correr el análisis fiscal de riesgos en tiempo real.
                </p>

                <form onSubmit={handleStartAudit} className="space-y-4">
                  {/* Selector de tipo */}
                  <div className="form-control w-full">
                    <label className="label py-1">
                      <span className="label-text text-xs font-semibold text-base-content/70">Tipo de Análisis</span>
                    </label>
                    <select
                      className="select select-bordered select-md w-full bg-base-100 rounded-btn"
                      value={auditType}
                      onChange={(e) => setAuditType(e.target.value)}
                    >
                      <option value="iva">IVA Acreditable</option>
                      <option value="isr">Deducibilidad ISR</option>
                      <option value="nomina">Retenciones de Nómina</option>
                      <option value="edo">Estatus EFOS/EDOS</option>
                    </select>
                  </div>

                  {/* Carga de archivo */}
                  <div className="form-control w-full">
                    <label className="label py-1">
                      <span className="label-text text-xs font-semibold text-base-content/70">Documento Fiscal</span>
                    </label>
                    <input 
                      type="file" 
                      className="file-input file-input-bordered file-input-md w-full bg-base-100 rounded-btn cursor-pointer file:bg-primary file:text-primary-content file:border-none file:hover:opacity-90"
                      required
                    />
                  </div>

                  {/* Comentarios */}
                  <div className="form-control w-full">
                    <label className="label py-1">
                      <span className="label-text text-xs font-semibold text-base-content/70">Notas de Auditoría (Opcional)</span>
                    </label>
                    <textarea
                      placeholder="Agrega notas o contexto sobre la transacción..."
                      className="textarea textarea-bordered textarea-md w-full h-20 bg-base-100 rounded-btn leading-tight"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  {/* Botón de acción */}
                  <button 
                    type="submit" 
                    className="btn btn-primary w-full mt-4 font-bold text-sm tracking-wide rounded-btn"
                    disabled={isAuditing}
                  >
                    {isAuditing ? (
                      <>
                        <span className="loading loading-spinner loading-xs"></span>
                        Ejecutando IA...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-rounded text-lg">biotech</span>
                        Iniciar Auditoría
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Nota al pie informativa */}
              <div className="mt-8 pt-4 border-t border-base-300 text-[10px] text-base-content/40 leading-relaxed">
                Todas las subidas están cifradas de extremo a extremo y son procesadas de acuerdo con la LFPDPPP mexicana y las pautas del SAT.
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
