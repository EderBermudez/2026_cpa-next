"use client";
import React from 'react';
import { useUser } from '../../hooks/useUser';
import ProductSwitcher from '../header/ProductSwitcher';
import CompanySwitcher from '../header/CompanySwitcher';

const truncate = (text: string, max = 16) =>
  text.length > max ? `${text.substring(0, max)}...` : text;

export default function Header() {
  const { user } = useUser();

  return (
    <header className="h-16 bg-base-100 border-b border-base-300 flex items-center justify-between px-0 sticky top-0 z-40 select-none transition-colors duration-200">

      {/* 📊 MATRIZ DE DATOS PURA */}
      <div className="flex items-center h-full">

        {/* Celda 1: Bienvenido */}
        <div className="flex flex-col justify-center px-5 h-full border-r border-base-300">
          <span className="text-[10px] text-base-content/40 font-display font-extrabold uppercase tracking-wider mb-0.5">
            Bienvenido:
          </span>
          <span className="text-base-content font-bold font-display text-sm uppercase">
            {truncate(user.name)}
          </span>
        </div>

        {/* Celda 2: Grupo Empresarial */}
        <div className="flex flex-col justify-center px-5 h-full border-r border-base-300">
          <span className="text-[10px] text-base-content/40 font-display font-extrabold uppercase tracking-wider mb-0.5">
            Grupo:
          </span>
          <span className="text-base-content font-bold font-display text-sm uppercase">
            {user.businessGroupId} - {truncate(user.businessGroup)}
          </span>
        </div>

        {/* Celda 3: COMBINADA E INTERACTIVA (ID - RFC - Nombre) */}
        <CompanySwitcher />

      </div>

      {/* 🎛️ CONTROLES DERECHOS Y PERFIL (daisyUI v5 NATIVO) */}
      <div className="flex items-center gap-4 pr-6">

        {/* Selector de Aplicaciones con permisos cruzados reactivos */}
        <ProductSwitcher />

        {/* Menú Dropdown del Usuario */}
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
            <div className="w-9 rounded-full bg-neutral text-neutral-content flex items-center justify-center border border-base-300">
              <span className="font-bold text-xs uppercase">{user.name.substring(0, 2)}</span>
            </div>
          </div>
          <ul tabIndex={0} className="dropdown-content menu bg-base-200 rounded-box z-50 w-56 p-2 shadow-2xl mt-2 border border-base-300 font-medium">
            <div className="px-4 py-2.5 border-b border-base-300 mb-1">
              <p className="text-xs text-base-content/40 font-display font-bold uppercase tracking-wider">Usuario</p>
              <p className="font-semibold text-sm text-base-content truncate">{user.name}</p>
              <p className="text-[11px] text-base-content/50 truncate font-mono">{user.email}</p>
            </div>
            <li><a className="py-2 text-xs"><span className="material-symbols-rounded text-lg">person</span> Mi Perfil</a></li>
            <li><a className="py-2 text-xs"><span className="material-symbols-rounded text-lg">settings</span> Ajustes</a></li>
            <div className="border-t border-base-300 my-1" />
            <li><a className="py-2 text-xs text-error hover:bg-error/10"><span className="material-symbols-rounded text-lg">logout</span> Cerrar Sesión</a></li>
          </ul>
        </div>

      </div>
    </header>
  );
}