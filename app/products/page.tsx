import ProductGrid from "../components/products/ProductGrid";
import { getLocalization } from "../utils/getLocalization";
import { getProductsListingSettings } from "../utils/getProductsListing";
import type { Metadata } from "next";
import { ReduxProvider } from "../providers";
import { Search } from "lucide-react";

// Fetch localization data
const localeData = getLocalization();

// Set page metadata
export const metadata: Metadata = {
  title: `${localeData.siteName} - ${localeData.labels.products}`,
  description: localeData.siteTagline,
};

export default function ProductsPage() {
  const productsListingSettings = getProductsListingSettings();

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header con título mejorado - SIN menú duplicado */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-primary-100/80 border border-primary-200/50 text-primary-700 text-xs font-semibold uppercase tracking-wider">
            🛍️ Nuestra colección
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight text-gray-900 drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
            <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700 bg-clip-text text-transparent">
              {localeData.labels.products}
            </span>
          </h1>
          <p className="text-gray-500 mt-3 text-base max-w-2xl mx-auto">
            Explora nuestra colección de productos digitales premium
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary-300 rounded-full" />
            <span className="w-3 h-3 rounded-full bg-primary-500/30 border-2 border-primary-400" />
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary-300 rounded-full" />
          </div>
        </div>

        {/* Barra de búsqueda y filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200 shadow-sm hover:shadow-md"
            />
          </div>
          <div className="flex gap-3">
            <select className="px-5 py-3.5 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200 shadow-sm hover:shadow-md text-gray-700 text-sm">
              <option>Todas las categorías</option>
              <option>Iconos 3D</option>
              <option>Abstractos</option>
              <option>Plugins</option>
              <option>Plantillas</option>
            </select>
            <select className="px-5 py-3.5 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all duration-200 shadow-sm hover:shadow-md text-gray-700 text-sm">
              <option>Ordenar por</option>
              <option>Más recientes</option>
              <option>Precio: menor a mayor</option>
              <option>Precio: mayor a menor</option>
              <option>Más vendidos</option>
            </select>
          </div>
        </div>

        {/* Grid de productos */}
        <div className="mt-2">
          <ReduxProvider>
            <ProductGrid pageSize={productsListingSettings.pageSize} />
          </ReduxProvider>
        </div>
      </div>
    </section>
  );
}
