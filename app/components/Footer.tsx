import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import ScrollToTopButton from "./ScrollToTopButton";
import { getLocalization } from "../utils/getLocalization";
import { ArrowUpRight } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

type SocialIcon = "SiFacebook" | "SiX" | "SiInstagram" | "SiLinkedin" | "SiYoutube";

const iconMap: Record<SocialIcon, React.ElementType> = {
  SiFacebook: SiFacebook,
  SiX: SiX,
  SiInstagram: SiInstagram,
  SiLinkedin: FaLinkedin,
  SiYoutube: SiYoutube
};

export default function Footer() {
  const content = getLocalization();

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 pt-16 pb-8 overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          
          {/* Marca - SIN ICONOS DUPLICADOS */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-display font-extrabold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              {content.siteName}
            </h2>
            <p className="text-sm text-gray-500 mt-2 max-w-xs mx-auto md:mx-0">
              {content.siteTagline}
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              {content.labels.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {content.footerLinks.map((link: FooterLink) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-all duration-200 hover:pl-1 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              {content.labels.contactUs}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  {content.labels.contactUs}
                </Link>
              </li>
              {content.phone && (
                <li>
                  <a href={`tel:${content.phone}`} className="text-gray-400 hover:text-white transition-colors">
                    {content.phone}
                  </a>
                </li>
              )}
              {content.address && (
                <li className="text-gray-500 text-sm max-w-xs mx-auto md:mx-0">
                  {content.address}
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Mantente al día
            </h3>
            <p className="text-sm text-gray-500 mb-3">
              Suscríbete para recibir novedades.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white text-sm font-medium rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_0_#3d45c9] hover:shadow-[0_2px_0_#3d45c9] active:shadow-[0_0px_0_#3d45c9] active:translate-y-1"
            >
              Suscribirse
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800/50 mt-12 pt-6 text-center text-sm text-gray-500">
          {content.copyright}
          <span className="mx-2">•</span>
          <Link
            href="https://github.com/tishonator/Pop-commerce"
            target="_blank"
            className="text-gray-400 hover:text-primary-400 transition-colors"
          >
            Powered by Pop-commerce
          </Link>
        </div>
      </div>

      <ScrollToTopButton />

      {/* ICONOS SOCIALES FLOTANTES - PARTE INFERIOR DERECHA */}
      <div className="fixed right-5 bottom-20 z-50 flex flex-col gap-3">
        {content.socialLinks.map(({ id, icon, url }) => {
          const IconComponent = iconMap[icon as SocialIcon];
          return (
            <Link
              key={id}
              href={url}
              target="_blank"
              className="group relative w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/50 hover:border-primary-300/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:shadow-xl active:translate-y-0.5 active:scale-95 shadow-md hover:shadow-primary-500/25"
            >
              <IconComponent 
                size={20} 
                className="text-gray-600 group-hover:text-primary-600 transition-colors duration-300" 
              />
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary-400/20 to-primary-600/20 blur-md -z-10" />
              <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none translate-x-2 group-hover:translate-x-0 shadow-lg">
                {icon.replace('Si', '').replace('Linkedin', 'LinkedIn')}
              </span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
}
