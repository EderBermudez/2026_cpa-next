"use client";
import { useState } from 'react';
import { motion } from "motion/react";
import { SIDEBAR_MENU } from '../../config/menu';
import SidebarItem from './SidebarItem';
import Icon from '../common/Icon';
import { useUser } from '../../hooks/useUser'; // Reintegrado para control empresarial

interface SidebarProps {
  isMainDark: boolean;
  setIsMainDark: (value: boolean) => void;
}

export default function Sidebar({ isMainDark, setIsMainDark }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { user } = useUser(); // Conexión a la sesión activa de EDR Group

  return (
    <aside
      className={`
        h-screen flex flex-col transition-all duration-300 
        bg-base-200 border-r border-base-300 select-none
        ${isCollapsed ? 'w-20' : 'w-72'}
      `}
    >
      {/* BRANDING DINÁMICO */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/80 rounded-lg grid place-content-center shadow-lg shadow-primary/20 flex-shrink-0">
          <Icon name="rocket_launch" className="text-xl text-white" />
        </div>
        {!isCollapsed && (
          <span className="font-display font-bold text-xl tracking-tight uppercase text-base-content">
            CPA 2026
          </span>
        )}
      </div>

      {/* SECCIÓN NAVEGACIÓN DINÁMICA CON FILTRO B2B PROTEGIDO */}
      <nav className="flex-1 px-2 space-y-1 mt-2 overflow-y-auto overflow-x-hidden">
        {SIDEBAR_MENU.map((item) => {
          // 🛡️ Validador estructural de seguridad (evita fugas visuales entre roles/permisos)
          const hasPermission = !item.roles || item.roles.includes(user.role);
          if (!hasPermission) return null;

          return (
            <SidebarItem
              key={item.title}
              item={item}
              isCollapsed={isCollapsed}
              isOpen={openSubmenu === item.title}
              onToggle={() => setOpenSubmenu(openSubmenu === item.title ? null : item.title)}
            />
          );
        })}
      </nav>

      {/* CONTROLES INFERIORES MULTI-TEMA */}
      <div className="p-4 border-t border-base-300 space-y-1">

        {/* BOTÓN MODO OSCURO */}
        <button
          onClick={() => setIsMainDark(!isMainDark)}
          className="btn btn-ghost justify-start w-full h-auto py-2.5 px-3 font-normal text-base-content/70 hover:text-base-content"
        >
          <Icon name={isMainDark ? 'light_mode' : 'dark_mode'} className="text-2xl" />
          {!isCollapsed && (
            <span className="font-sans font-medium text-[14px] whitespace-nowrap overflow-hidden text-ellipsis">
              {isMainDark ? 'Modo Claro' : 'Modo Oscuro'}
            </span>
          )}
        </button>

        {/* BOTÓN COLAPSAR EXPANDIR */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="btn btn-ghost justify-start w-full h-auto py-2.5 px-3 font-normal text-base-content/40 hover:text-base-content"
        >
          <motion.div animate={{ rotate: isCollapsed ? 180 : 0 }} className="flex items-center">
            <Icon name="left_panel_close" className="text-2xl" />
          </motion.div>
          {!isCollapsed && <span className="font-sans font-medium text-[14px]">Minimizar</span>}
        </button>

      </div>
    </aside>
  );
}