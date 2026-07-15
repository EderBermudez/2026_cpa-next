"use client";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";

const truncate = (text: string, max = 16) =>
  text.length > max ? `${text.substring(0, max)}...` : text;

export default function CompanySwitcher() {
  const { user, switchCompany } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative flex items-center h-full select-none"
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* 💳 BOTÓN INTEGRADO: ID - RFC - NOMBRE */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col text-left px-5 h-full justify-center transition-all cursor-pointer border-r border-base-300 group hover:bg-base-300/30"
      >
        <span className="text-[10px] text-base-content/40 font-display font-extrabold uppercase tracking-wider mb-0.5">
          Empresa:
        </span>
        <div className="flex items-center gap-2 text-base-content font-bold font-display text-sm">
          <span className="bg-base-300/60 px-1.5 py-0.5 rounded text-[11px] font-mono tracking-tight text-base-content/70">
            {user.activeCompany.id}
          </span>
          <span className="font-mono text-primary tracking-wide text-[13px]">
            {user.activeCompany.rfc}
          </span>
          <span className="text-base-content/45 font-normal mx-0.5">|</span>
          <span className="uppercase">
            {truncate(user.activeCompany.name)}
          </span>
          <span className="material-symbols-rounded text-xs opacity-40 group-hover:opacity-100 transition-opacity ml-1">
            keyboard_arrow_down
          </span>
        </div>
      </button>

      {/* DESPLEGABLE DE SELECCIÓN */}
      <div className={`
        absolute left-0 top-[100%] w-85 bg-base-200 border border-base-300 
        rounded-b-xl shadow-2xl p-1.5 z-50 transition-all duration-200 mt-[-1px]
        ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-1 pointer-events-none'}
      `}>
        {user.assignedCompanies.map((company) => {
          const isActive = company.id === user.activeCompany.id;
          return (
            <button
              key={company.id}
              onClick={() => {
                switchCompany(company.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-all cursor-pointer ${isActive
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-base-content/70 hover:bg-base-300/60 hover:text-base-content'
                }`}
            >
              <div className="flex flex-col truncate pr-2">
                <span className="text-xs font-semibold truncate uppercase">{company.name}</span>
                <span className="text-[10px] opacity-50 mt-0.5 font-mono">ID: {company.id} | RFC: {company.rfc}</span>
              </div>
              {isActive && <span className="material-symbols-rounded text-sm text-primary">check_circle</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}