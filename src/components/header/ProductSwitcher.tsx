"use client";
import { ALL_PRODUCTS } from '../../config/apps';
import { useUser } from '../../hooks/useUser';
import Icon from '../common/Icon';

export default function ProductSwitcher() {
  const { user } = useUser();

  // 🛡️ Filtro Avanzado por Permisos de Asignación de Contrato
  const allowedProducts = ALL_PRODUCTS.filter((prod) => {
    // Verificamos si el producto del inventario existe dentro de las asignaciones de la empresa activa
    return user.activeCompany.productGrants.some(
      (grant) => grant.productId === prod.id
    );
  });

  return (
    <div className="dropdown dropdown-end flex items-center h-full select-none">
      {/* Botón Disparador */}
      <div 
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle btn-md text-base-content/60 hover:text-primary hover:bg-primary/10"
      >        
        <Icon name="change_circle" className="text-3xl" />
      </div>

      {/* Panel Desplegable Shark Semántico */}
      <div 
        tabIndex={0}
        className="dropdown-content z-[50] w-80 bg-base-200 border border-base-300 rounded-box shadow-2xl p-4 mt-2"
      >
        <div className="px-1 pb-3 mb-3 border-b border-base-300">
          <span className="text-base-content/40 font-display font-bold text-[10px] uppercase tracking-widest block mb-0.5">
            {user.businessGroup}
          </span>
          <span className="text-base-content font-sans font-semibold text-xs block">
            Módulos asignados en <span className="text-primary">{user.activeCompany.name}</span>
          </span>
        </div>

        {/* Cuadrícula de Productos Asignados */}
        <div className="grid grid-cols-3 gap-3">
          {allowedProducts.map((prod) => (
            <button
              key={prod.id}
              onClick={() => {
                // Si en el futuro hay redirección, se ejecuta aquí y cerramos el dropdown enfocando el body
                if (document.activeElement instanceof HTMLElement) {
                  document.activeElement.blur();
                }
              }}
              className="flex flex-col items-center p-3 rounded-xl hover:bg-base-300/50 cursor-pointer transition-all duration-200 group"
            >
              <div className="w-12 h-12 mb-2 rounded-lg bg-base-100 flex items-center justify-center p-1 border border-base-300 shadow-sm group-hover:scale-105 transition-transform">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-contain" />
              </div>
              <span className="text-[10px] font-bold text-base-content/80 text-center leading-tight uppercase group-hover:text-primary transition-colors">
                {prod.shortName}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}