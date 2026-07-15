// src/components/layout/AppWrapper.tsx
"use client";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  // Por defecto iniciamos en Modo Oscuro Executive (isMainDark = true)
  const [isMainDark, setIsMainDark] = useState(true);

  // Este efecto le inyecta a daisyUI el tema en tiempo real en la etiqueta HTML
  useEffect(() => {
    const html = document.querySelector("html");
    if (html) {
      html.setAttribute("data-theme", isMainDark ? "cpa-dark" : "cpa-light");
      // Sincronizamos también la clase de Tailwind por si acaso
      if (isMainDark) html.classList.add("dark");
      else html.classList.remove("dark");
    }
  }, [isMainDark]);

  return (
    <body className="flex h-screen w-screen overflow-hidden bg-base-100 text-base-content m-0 p-0">
      {/* 1. Tu Sidebar dinámico con animaciones de Motion */}
      <Sidebar isMainDark={isMainDark} setIsMainDark={setIsMainDark} />

      {/* 2. El Contenedor de Trabajo */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* 3. Tu Header con el selector de productos */}
        <Header />

        {/* 4. El contenido de las páginas */}
        <main className="flex-1 overflow-y-auto bg-base-100 p-6 transition-colors duration-200">
          {children}
        </main>
      </div>
    </body>
  );
}