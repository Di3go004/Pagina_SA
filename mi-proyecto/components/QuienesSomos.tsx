"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Eye, Diamond, Award, ChevronDown } from "lucide-react";

export default function QuienesSomos() {
  const [isQualityPolicyOpen, setIsQualityPolicyOpen] = useState(false);

  const cards = [
    {
      title: "Nuestra Misión",
      icon: <Target className="w-8 h-8 text-primary" />,
      description:
        "Brindar soluciones metrológicas confiables y precisas que aseguren la calidad y competitividad de nuestros clientes en la industria.",
    },
    {
      title: "Nuestra Visión",
      icon: <Eye className="w-8 h-8 text-primary" />,
      description:
        "Ser reconocidos como el laboratorio de calibración y servicios técnicos líder en Centroamérica por nuestra excelencia y profesionalismo.",
    },
    {
      title: "Nuestros Valores",
      icon: <Diamond className="w-8 h-8 text-primary" />,
      description:
        "Actuamos con Integridad, Compromiso, Precisión, Innovación y Enfoque en el cliente para garantizar el mejor servicio en cada proyecto.",
    },
  ];

  return (
    <section id="quienes-somos" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            Conoce más sobre nosotros
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Quiénes Somos
          </h2>
          <p className="text-lg text-black/70 leading-relaxed">
            En Soluciones Exactas, somos un equipo de expertos dedicados a
            ofrecer servicios especializados en metrología, mantenimiento y
            proyectos industriales. Contamos con años de experiencia apoyando a
            empresas en Nicaragua y la región.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 border border-black/5 shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {card.title}
              </h3>
              <p className="text-black/70 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-black/[0.03] rounded-2xl overflow-hidden border border-black/5"
        >
          <button
            onClick={() => setIsQualityPolicyOpen(!isQualityPolicyOpen)}
            className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-black/5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xl md:text-2xl font-bold text-primary">
                Política de Calidad
              </span>
            </div>
            <motion.div
              animate={{ rotate: isQualityPolicyOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-primary" />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {isQualityPolicyOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-6 md:px-[88px] pb-8 pt-0 text-black/70 leading-relaxed">
                  <p>
                    Nos comprometemos a cumplir con los más altos estándares de
                    calidad, normativas nacionales e internacionales. Nuestro
                    sistema de gestión de calidad asegura la trazabilidad,
                    confidencialidad y mejora continua en todos nuestros
                    procesos para superar las expectativas de nuestros clientes.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
