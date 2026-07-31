"use client";

import { motion } from "framer-motion";
import { 
  Scale, 
  Wrench, 
  ClipboardList, 
  Settings, 
  RefreshCw, 
  PackageSearch,
  ArrowRight
} from "lucide-react";

export default function Servicios() {
  const servicios = [
    {
      title: "Calibración",
      icon: <Scale className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Aseguramos la precisión de tus instrumentos de medición cumpliendo con normativas internacionales.",
    },
    {
      title: "Servicio Técnico",
      icon: <Wrench className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Reparación y diagnóstico de equipos industriales con técnicos altamente capacitados.",
    },
    {
      title: "Proyectos",
      icon: <ClipboardList className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Diseño e implementación de soluciones a medida para la optimización de procesos.",
    },
    {
      title: "Mantenimiento",
      icon: <Settings className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Planes preventivos y correctivos para maximizar la vida útil de tu maquinaria.",
    },
    {
      title: "Kits de conversión",
      icon: <RefreshCw className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Actualización de sistemas antiguos (retrofit) para mejorar su eficiencia y conectividad.",
    },
    {
      title: "Venta de repuestos",
      icon: <PackageSearch className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
      description: "Suministro de partes originales y equivalentes de alta calidad para la industria.",
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-black/[0.02]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            Nuestras Soluciones
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Servicios Principales
          </h2>
          <p className="text-lg text-black/60 max-w-2xl mx-auto">
            Ofrecemos un catálogo completo de servicios respaldados por personal técnico certificado para garantizar la continuidad de sus operaciones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicios.map((servicio, index) => (
            <motion.div
              key={servicio.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-8 border border-black/5 hover:bg-primary transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-xl bg-accent/10 group-hover:bg-white/20 flex items-center justify-center mb-6 transition-colors">
                {servicio.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary group-hover:text-white mb-3 transition-colors">
                {servicio.title}
              </h3>
              <p className="text-black/70 group-hover:text-white/80 leading-relaxed mb-6 transition-colors min-h-[80px]">
                {servicio.description}
              </p>
              <a 
                href="#contacto" 
                className="inline-flex items-center gap-2 text-primary font-medium group-hover:text-accent transition-colors"
              >
                Más info
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
