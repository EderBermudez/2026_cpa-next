"use client";
import { useState, useEffect } from "react";

interface ProductGrant {
  productId: string;
  role: string;
}

interface Company {
  id: string;
  name: string;
  rfc: string;
  productGrants: ProductGrant[];
}

// 🌐 Memoria centralizada para que todos los componentes escuchen el mismo cambio
let globalActiveCompanyId = "98765";
const stateListeners = new Set<() => void>();

export function useUser() {
  const assignedCompanies: Company[] = [
    {
      id: "98765",
      name: "EDR Technologies S.A. de C.V.",
      rfc: "ETE160629E8A",
      productGrants: [
        { productId: "facr", role: "auditor_senior" },
        { productId: "risk", role: "auditor_senior" },
        { productId: "nomr", role: "contador" },
        { productId: "taxx", role: "visor" }
      ]
    },
    {
      id: "54321",
      name: "EDR Web Solutions S.A. de C.V.",
      rfc: "EWS210414T54",
      productGrants: [
        { productId: "facr", role: "administrador" },
        { productId: "taxx", role: "auditor_junior" }
      ]
    },
    {
      id: "11223",
      name: "EDR Consulting S.A. de C.V.",
      rfc: "ECO190823HJK",
      productGrants: [
        { productId: "risk", role: "director_riesgos" }
      ]
    }
  ];

  // Forzar actualización visual en el componente que use el hook
  const [, setUpdater] = useState({});

  useEffect(() => {
    const forceUpdate = () => setUpdater({});
    stateListeners.add(forceUpdate);
    return () => { stateListeners.delete(forceUpdate); };
  }, []);

  const activeCompany = assignedCompanies.find(c => c.id === globalActiveCompanyId) || assignedCompanies[0];

  return {
    user: {
      name: "Eder Bermudez",
      email: "eder.bermudez@cpavs.mx",
      businessGroupId: "0921",
      businessGroup: "EDR Group",
      role: "admin", // Rol operativo para el menú
      assignedCompanies,
      activeCompany
    },
    switchCompany: (companyId: string) => {
      globalActiveCompanyId = companyId;
      stateListeners.forEach(listener => listener());
    }
  };
}