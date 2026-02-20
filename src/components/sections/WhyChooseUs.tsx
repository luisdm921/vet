"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaHeartbeat,
  FaShieldAlt,
  FaHome,
  FaMedal,
  FaLeaf,
  FaSmile,
  FaPaw,
} from "react-icons/fa";

const reasons = [
  {
    icon: FaHeartbeat,
    title: "Diagnóstico Preciso",
    description:
      "Laboratorio propio con resultados el mismo día para actuar rápidamente.",
    emoji: "🔬",
  },
  {
    icon: FaShieldAlt,
    title: "Seguridad Garantizada",
    description:
      "Protocolos estrictos de higiene y bioseguridad en cada procedimiento.",
    emoji: "🛡️",
  },
  {
    icon: FaHome,
    title: "Ambiente Amigable",
    description:
      "Instalaciones diseñadas para que tu mascota se sienta como en casa.",
    emoji: "🏠",
  },
  {
    icon: FaMedal,
    title: "Precios Justos",
    description:
      "Planes de pago y paquetes de salud accesibles para todas las familias.",
    emoji: "💰",
  },
  {
    icon: FaLeaf,
    title: "Medicina Natural",
    description:
      "Combinamos medicina tradicional con terapias alternativas y naturales.",
    emoji: "🌿",
  },
  {
    icon: FaSmile,
    title: "Seguimiento Post-Consulta",
    description:
      "Hacemos seguimiento de cada caso para asegurar la recuperación total.",
    emoji: "📋",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.01, rootMargin: "100px" },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Full gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

      {/* Animated paws background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <FaPaw
            key={i}
            className="absolute text-white/[0.03] animate-float"
            style={{
              left: `${5 + i * 10}%`,
              top: `${10 + (i % 4) * 20}%`,
              fontSize: `${20 + (i % 5) * 10}px`,
              animationDelay: `${i * 0.5}s`,
              transform: `rotate(${i * 25}deg)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`mb-4 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md text-white/90 rounded-full text-sm font-bold border border-white/20">
              <span>✨</span> ¿Por Qué Elegirnos?
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-white mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            La Diferencia de
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-warm-400">
              Firo Vet
            </span>
          </h2>
          <p
            className={`text-lg text-white/70 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Más que una veterinaria, somos una familia que cuida de la tuya.
            Descubre por qué miles de familias confían en nosotros.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`group transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${300 + index * 100}ms`,
              }}
            >
              <div className="relative h-full p-7 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10">
                {/* Emoji background */}
                <div className="absolute top-4 right-4 text-3xl opacity-20 group-hover:opacity-40 group-hover:scale-125 transition-all duration-300">
                  {reason.emoji}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-warm-500 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary-500/20">
                  <reason.icon className="text-white text-xl" />
                </div>

                <h3 className="text-lg font-extrabold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
