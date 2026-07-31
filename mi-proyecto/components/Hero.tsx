"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[95vh] flex items-center justify-center pt-20 overflow-hidden w-full">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }}
      >
        {/* Modern multi-layer gradient for premium look */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-primary/80 to-accent/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block py-1.5 px-4 rounded-full bg-accent/20 border border-accent/30 text-accent font-medium text-sm mb-6 backdrop-blur-md shadow-sm"
            >
              Expertos en Metrología
            </motion.span>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              Precisión que <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">impulsa</span> tu industria
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              Soluciones integrales en calibración, mantenimiento preventivo y venta de equipos para asegurar la máxima calidad en tus procesos industriales.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/50500000000" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#20bd5a] transition-all hover:scale-105 shadow-lg shadow-[#25D366]/30"
              >
                <MessageCircle size={20} />
                Contactar por WhatsApp
              </a>
              <a 
                href="#servicios" 
                className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary border border-white/30 hover:border-white transition-all group"
              >
                Nuestros Servicios
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
