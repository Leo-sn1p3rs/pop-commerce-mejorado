import type { Metadata } from "next";
import Link from "next/link";
import { getDocumentationPages } from "../utils/getDocumentation";
import { getLocalization } from "../utils/getLocalization";

const localeData = getLocalization();

// Set page metadata
export const metadata: Metadata = {
  title: `Documentation - ${localeData.siteName}`,
  description: "Browse Pop-commerce documentation and guides",
};

export default function DocumentationPage() {
  const documentationPages = getDocumentationPages();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50/90 via-blue-100/60 to-blue-50/30 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Page Header */}
        <div className="text-center mb-14 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" />
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Documentación
          </h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Aprende a configurar y administrar tu tienda con nuestras guías detalladas
          </p>
        </div>

        {/* Documentation Pages List - Tarjetas tipo botones grandes */}
        {documentationPages.length === 0 ? (
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-soft p-12 text-center border border-blue-200/50">
            <p className="text-gray-500">
              No documentation pages found. Add pages to{" "}
              <code className="bg-blue-100/70 px-3 py-1.5 rounded-lg text-sm font-mono text-blue-700">
                configs/documentation-pages.json
              </code>
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {documentationPages.map((page) => (
              <Link
                key={page.slug}
                href={`/documentation/${page.slug}`}
                className="group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 p-7 block border border-blue-200/40 hover:border-blue-400/60 hover:-translate-y-1.5 hover:scale-[1.01] active:scale-[0.99] active:translate-y-0.5"
              >
                {/* Efecto de brillo al hacer hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-blue-400/5 group-hover:to-transparent transition-all duration-500" />
                
                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="text-xl md:text-2xl font-display font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">
                      {page.title}
                    </h2>
                    <p className="text-gray-500 group-hover:text-gray-700 mt-1 text-sm leading-relaxed max-w-2xl transition-colors duration-200">
                      {page.description}
                    </p>
                  </div>

                  {/* Flecha circular tipo botón */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-blue-100/50 group-hover:bg-blue-200/60 flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:scale-110 group-hover:-translate-y-0.5 border border-blue-200/50 group-hover:border-blue-400/60">
                    <svg
                      className="w-6 h-6 text-blue-600 group-hover:text-blue-700 transition-colors duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Línea decorativa inferior con glow */}
                <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-blue-300/30 to-transparent group-hover:via-blue-400/60 transition-all duration-300" />
              </Link>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-400 border-t border-blue-200/30 pt-8">
          <p>¿Necesitas ayuda? <Link href="/contact" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">Contáctanos</Link></p>
        </div>
      </div>
    </main>
  );
}
