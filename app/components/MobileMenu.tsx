"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import MiniCart from "./MiniCart";
import { ReduxProvider } from "../providers";
import { usePathname } from "next/navigation";

interface MenuItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  menuItems: MenuItem[];
}

const MobileMenu = ({ menuItems }: MobileMenuProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();
  const isCartOrCheckoutPage = pathname === "/cart" || pathname === "/checkout";

  return (
    <ReduxProvider>
      {/* Mobile Header Buttons (Burger + Cart) */}
      <div className="flex items-center gap-4 md:hidden">
        <button
          className="text-gray-900 hover:text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {!isCartOrCheckoutPage &&
          <MiniCart />
        }
      </div>

      {/* Navigation Menu for Mobile & Desktop */}
      <nav
        className={`absolute md:static top-16 left-0 w-full md:w-auto bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none flex flex-col md:flex-row items-start md:items-center p-6 md:p-0 transition-all shadow-lg md:shadow-none ${
          isMenuOpen ? "block" : "hidden"
        } md:flex`}
      >
        {menuItems.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="px-4 py-2 md:py-3 block text-sm md:text-base font-medium text-gray-800 hover:text-primary-600 transition-all duration-300 ease-in-out relative group"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="relative inline-block group-hover:scale-105 group-hover:-translate-y-0.5 transition-transform duration-200 ease-in-out group-active:scale-95">
              {label}
            </span>
            {/* Línea decorativa 3D */}
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_8px_rgba(99,120,245,0.5)]" />
          </Link>
        ))}

        {/* Desktop Cart Icon (hidden on mobile) */}
        {!isCartOrCheckoutPage &&
          <div className="hidden md:flex md:ml-4">
            <MiniCart />
          </div>
        }
      </nav>
    </ReduxProvider>
  );
};

export default MobileMenu;
