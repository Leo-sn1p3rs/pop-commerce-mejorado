"use client";

import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import MobileMenu from "./MobileMenu";
import MiniCart from "./MiniCart";
import { ReduxProvider } from "../providers";
import { getLocalization } from "../utils/getLocalization";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const iconMap = {
  SiFacebook: SiFacebook,
  SiX: SiX,
  SiInstagram: SiInstagram,
  SiLinkedin: FaLinkedin,
  SiYoutube: SiYoutube,
};

// Submenú para Products
const productsSubmenu = [
  { label: "Todos los productos", href: "/products" },
  { label: "Categoría 1", href: "/products/category/1" },
  { label: "Categoría 2", href: "/products/category/2" },
  { label: "Categoría 3", href: "/products/category/3" },
  { label: "Ofertas", href: "/products/sale" },
];

export default function Header() {
  const content = getLocalization();
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-2.5 px-4 flex justify-between items-center text-sm md:text-base shadow-lg shadow-primary-600/20">
        <p className="hidden md:block">
          <Link href="/contact" className="text-white/90 hover:text-white transition font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
            {content.labels.contactUs || "Contact Us"}
          </Link>
        </p>

        <div className="flex-1"></div>

        <p className="block md:hidden">
          <Link href="/contact" className="text-white/90 hover:text-white transition font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
            {content.labels.contactUs || "Contact Us"}
          </Link>
        </p>
      </div>

      {/* MAIN HEADER - SIN ICONOS SOCIALES DUPLICADOS */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 py-3 px-4 flex justify-between items-center relative z-40 sticky top-0 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <div>
          <h1 className="text-2xl font-display font-extrabold tracking-tight drop-shadow-[0_2px_4px_rgba(99,120,245,0.15)]">
            <Link href="/" className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent hover:from-primary-500 hover:to-primary-700 transition hover:scale-105 inline-block">
              {content.siteName}
            </Link>
          </h1>
          <p className="text-xs text-gray-500 font-medium -mt-0.5 drop-shadow-sm">{content.siteTagline}</p>
        </div>

        {/* Navegación Desktop con menú desplegable + CARRITO REAL */}
        <nav className="hidden md:flex items-center gap-1">
          {content.menu.map((item: { label: string; href: string }) => {
            if (item.label === "Products") {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                >
                  <button
                    className="relative px-4 py-2 text-sm font-semibold text-gray-700 hover:text-primary-600 transition-all duration-300 ease-in-out group flex items-center gap-1"
                  >
                    <span className="relative inline-block group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 ease-out group-active:scale-95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)] group-hover:drop-shadow-[0_4px_12px_rgba(99,120,245,0.3)]">
                      {item.label}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} />
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_12px_rgba(99,120,245,0.6)]" />
                  </button>

                  <div className={`absolute top-full left-0 mt-1 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100/50 overflow-hidden transition-all duration-300 origin-top ${isProductsOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
                    {productsSubmenu.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block px-5 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-transparent hover:text-primary-600 transition-all duration-200 border-b border-gray-50 last:border-0 hover:pl-6"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className="relative px-4 py-2 text-sm font-semibold text-gray-700 hover:text-primary-600 transition-all duration-300 ease-in-out group"
              >
                <span className="relative inline-block group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 ease-out group-active:scale-95 drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)] group-hover:drop-shadow-[0_4px_12px_rgba(99,120,245,0.3)]">
                  {item.label}
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_12px_rgba(99,120,245,0.6)]" />
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none text-primary-500 blur-sm select-none">
                  {item.label}
                </span>
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-b from-primary-500/5 to-transparent rounded-lg -z-10" />
              </Link>
            );
          })}

          {/* CARRITO REAL CON REDUX */}
          <ReduxProvider>
            <MiniCart />
          </ReduxProvider>
        </nav>

        {/* MobileMenu - solo visible en móvil */}
        <div className="md:hidden">
          <MobileMenu menuItems={content.menu} />
        </div>
      </header>
    </>
  );
}
