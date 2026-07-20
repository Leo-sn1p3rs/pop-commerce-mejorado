"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLocalization } from "../../context/LocalizationContext";
import { ArrowRight, Sparkles, Rocket } from "lucide-react";

export default function HomepageBanner() {
  const { homepage } = useLocalization();

  if (!homepage?.banner) {
    return null;
  }

  const { title, subtitle, buttonText, ctaLink, imagePath } = homepage.banner;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo nítida */}
      {imagePath && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${imagePath})` }}
        />
      )}

      {/* Capa sutil para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />

      {/* Efectos de luz decorativos */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      {/* Línea decorativa superior */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white"
      >
        {/* Badge con glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sm font-medium shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-shadow duration-300"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>Transforma tu negocio</span>
          <Rocket className="w-4 h-4 text-yellow-300" />
        </motion.div>

        {/* Título con sombras y glow */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[1.1] tracking-tight"
          style={{
            textShadow: '0 4px 30px rgba(0,0,0,0.3), 0 0 60px rgba(0,0,0,0.1)'
          }}
        >
          <span className="bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            {title}
          </span>
        </motion.h1>

        {/* Subtítulo con sombra */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl lg:text-3xl mt-6 text-white/95 max-w-2xl mx-auto font-light tracking-wide"
          style={{
            textShadow: '0 2px 20px rgba(0,0,0,0.4)'
          }}
        >
          {subtitle}
        </motion.p>

        {/* Botones con efecto 3D mejorado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-5 justify-center"
        >
          <Link
            href={ctaLink}
            className="group inline-flex items-center justify-center gap-3 bg-white text-gray-900 hover:bg-gray-50 px-10 py-5 rounded-full text-lg font-bold shadow-[0_8px_0_#a0a0a0,0_20px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_0_#a0a0a0,0_20px_40px_rgba(0,0,0,0.4)] active:shadow-[0_0px_0_#a0a0a0,0_20px_40px_rgba(0,0,0,0.3)] active:translate-y-2 transition-all duration-150 ease-in-out hover:scale-105"
          >
            {buttonText}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 group-hover:scale-110 transition-all duration-300" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-xl border-2 border-white/40 text-white hover:bg-white/25 px-10 py-5 rounded-full text-lg font-medium shadow-[0_8px_0_rgba(255,255,255,0.15),0_20px_40px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_0_rgba(255,255,255,0.15),0_20px_40px_rgba(0,0,0,0.3)] active:shadow-[0_0px_0_rgba(255,255,255,0.15),0_20px_40px_rgba(0,0,0,0.2)] active:translate-y-2 transition-all duration-150 ease-in-out hover:scale-105"
          >
            Ver productos
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Indicador de scroll mejorado */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs"
        >
          <span className="tracking-widest uppercase text-[10px]">Desplázate</span>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-2 bg-white/60 rounded-full mt-1.5 shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
