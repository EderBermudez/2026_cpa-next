"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type MenuItem } from '../../config/menu';

interface Props {
  item: MenuItem;
  isCollapsed: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export default function SidebarItem({ item, isCollapsed, isOpen, onToggle }: Props) {
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();
  const hasSubmenu = !!item.submenu;

  // ✨ ELIMINADA LA PLASTA NEGRA: Ahora usamos acentos premium translúcidos integrados a daisyUI
  const activeStyles = `btn btn-sm justify-start w-full bg-primary/10 text-primary border border-primary/20 shadow-xs font-semibold py-2 px-3 h-auto rounded-btn hover:bg-primary/15 transition-all`;
  const inactiveStyles = `btn btn-ghost justify-start w-full font-normal border border-transparent text-base-content/70 hover:text-base-content py-2 px-3 h-auto rounded-btn hover:bg-base-300/30`;

  const isRouteActive = (path: string) => pathname === path;
  const isSubmenuActive = item.submenu?.some(sub => pathname === sub.path);

  return (
    <div
      className="mb-1 px-2 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* --- BOTÓN PRINCIPAL / DISPARADOR --- */}
      {hasSubmenu ? (
        <button
          onClick={onToggle}
          className={`group cursor-pointer ${isOpen || isSubmenuActive ? activeStyles : inactiveStyles}`}
        >
          <MenuContent item={item} isCollapsed={isCollapsed} isOpen={isOpen} hasSubmenu={hasSubmenu} />
        </button>
      ) : (
        <Link
          href={item.path || '#'}
          className={`group ${isRouteActive(item.path || '') ? activeStyles : inactiveStyles}`}
        >
          <MenuContent item={item} isCollapsed={isCollapsed} isOpen={false} hasSubmenu={false} />
        </Link>
      )}

      {/* --- MODO EXPANDIDO: ACORDEÓN --- */}
      <AnimatePresence>
        {!isCollapsed && hasSubmenu && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="ml-7 pl-4 border-l border-base-300 space-y-1 my-1">
              {item.submenu?.map((sub) => (
                <Link
                  key={sub.path}
                  href={sub.path}
                  className={`block py-1.5 text-[13px] rounded-btn px-2 transition-colors
                    ${isRouteActive(sub.path)
                      ? 'text-primary font-bold bg-primary/10'
                      : 'text-base-content/60 hover:text-base-content hover:bg-base-300/30'}
                  `}
                >
                  {sub.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MODO COLAPSADO: FLYOUT PREMIUM MULTI-TEMA --- */}
      <AnimatePresence>
        {isCollapsed && isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 8, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-full top-0 pl-4 w-56 z-[100] before:content-[''] before:absolute before:left-0 before:top-0 before:w-4 before:h-full before:bg-transparent"
          >
            <div className="bg-base-200 border border-base-300 rounded-box shadow-2xl overflow-hidden">
              <div className="bg-base-300/40 px-4 py-3 border-b border-base-300">
                <span className="text-base-content/50 font-display font-bold text-[10px] uppercase tracking-widest block">
                  {item.title}
                </span>
              </div>

              <div className="p-2 space-y-1">
                {hasSubmenu ? (
                  item.submenu?.map((sub) => (
                    <Link
                      key={sub.path}
                      href={sub.path}
                      className={`btn btn-xs justify-start w-full font-normal rounded-btn border border-transparent
                        ${isRouteActive(sub.path)
                          ? 'bg-primary/10 text-primary font-semibold border-primary/20'
                          : 'btn-ghost text-base-content/70 hover:text-base-content'}`}
                    >
                      {sub.title}
                    </Link>
                  ))
                ) : (
                  <Link
                    href={item.path || '#'}
                    className="btn btn-xs btn-ghost justify-start w-full font-normal rounded-btn text-base-content/70 hover:text-base-content"
                  >
                    Abrir {item.title}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuContent({ item, isCollapsed, isOpen, hasSubmenu }: any) {
  return (
    <>
      <span className="opacity-80 group-hover:opacity-100 flex-shrink-0 flex items-center justify-center">
        <span className="material-symbols-rounded text-xl">{item.icon}</span>
      </span>
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left font-sans font-medium text-[14px] tracking-wide whitespace-nowrap overflow-hidden text-ellipsis">
            {item.title}
          </span>
          {hasSubmenu && (
            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              className="opacity-50 flex-shrink-0 flex items-center"
            >
              <span className="material-symbols-rounded text-lg">keyboard_arrow_down</span>
            </motion.span>
          )}
        </>
      )}
    </>
  );
}