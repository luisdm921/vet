"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaStethoscope,
  FaSyringe,
  FaCut,
  FaAmbulance,
  FaBone,
  FaBath,
  FaArrowRight,
  FaPaw,
} from "react-icons/fa";

const services = [
  {
    icon: FaStethoscope,
    emoji: "🩺",
    title: "Consulta General",
    description:
      "Revisiones completas para mantener a tu mascota saludable. Diagnóstico preciso con tecnología avanzada.",
    features: [
      "Examen físico completo",
      "Diagnóstico por imagen",
      "Análisis clínicos",
      "Plan de salud personalizado",
    ],
    color: "from-primary-500 to-warm-500",
    bgColor: "bg-gradient-to-br from-primary-50/80 to-warm-50/80",
    borderColor: "border-primary-200/50",
    iconBg: "from-primary-500 to-warm-500",
  },
  {
    icon: FaSyringe,
    emoji: "💉",
    title: "Vacunación",
    description:
      "Protege a tu mascota con esquemas de vacunación actualizados. Prevención es la mejor medicina.",
    features: [
      "Esquema completo perros",
      "Esquema completo gatos",
      "Desparasitación",
      "Carnet de vacunación",
    ],
    color: "from-secondary-500 to-nature-500",
    bgColor: "bg-gradient-to-br from-secondary-50/80 to-nature-50/80",
    borderColor: "border-secondary-200/50",
    iconBg: "from-secondary-500 to-nature-500",
  },
  {
    icon: FaCut,
    emoji: "✂️",
    title: "Cirugía",
    description:
      "Procedimientos quirúrgicos con los más altos estándares de seguridad y equipamiento moderno.",
    features: [
      "Esterilización",
      "Cirugía de tejidos blandos",
      "Traumatología",
      "Monitoreo post-op",
    ],
    color: "from-accent-500 to-accent-600",
    bgColor: "bg-gradient-to-br from-accent-50/80 to-purple-50/80",
    borderColor: "border-accent-200/50",
    iconBg: "from-accent-500 to-accent-600",
  },
  {
    icon: FaAmbulance,
    emoji: "🚨",
    title: "Urgencias 24/7",
    description:
      "Servicio de emergencias disponible las 24 horas, los 7 días de la semana. Siempre listos para tu mascota.",
    features: [
      "Atención inmediata",
      "Hospitalización",
      "Terapia intensiva",
      "Línea de emergencias",
    ],
    color: "from-red-500 to-primary-500",
    bgColor: "bg-gradient-to-br from-red-50/80 to-primary-50/80",
    borderColor: "border-red-200/50",
    iconBg: "from-red-500 to-primary-500",
  },
  {
    icon: FaBone,
    emoji: "🦴",
    title: "Nutrición Animal",
    description:
      "Planes alimenticios personalizados según raza, edad y condición. Tu mascota merece la mejor alimentación.",
    features: [
      "Evaluación nutricional",
      "Dietas especializadas",
      "Control de peso",
      "Suplementación",
    ],
    color: "from-warm-500 to-primary-400",
    bgColor: "bg-gradient-to-br from-warm-50/80 to-primary-50/80",
    borderColor: "border-warm-200/50",
    iconBg: "from-warm-500 to-primary-400",
  },
  {
    icon: FaBath,
    emoji: "🛁",
    title: "Estética & Grooming",
    description:
      "Servicio de peluquería y spa para mascotas. Baño, corte, limpieza dental y tratamientos de belleza.",
    features: [
      "Baño medicado",
      "Corte de pelo",
      "Limpieza de oídos",
      "Corte de uñas",
    ],
    color: "from-nature-500 to-secondary-500",
    bgColor: "bg-gradient-to-br from-nature-50/80 to-secondary-50/80",
    borderColor: "border-nature-200/50",
    iconBg: "from-nature-500 to-secondary-500",
  },
];

const Services = () => {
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
    <section
      id="servicios"
      className="py-24 bg-gradient-to-b from-[#fffbf5] to-white relative overflow-hidden"
      ref={ref}
    >
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full opacity-[0.03] blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500 rounded-full opacity-[0.03] blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-warm-500 rounded-full opacity-[0.02] blur-3xl"></div>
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
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-100 to-warm-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200/50">
              <FaPaw className="animate-paw-print" /> Nuestros Servicios
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Cuidado Veterinario
            <span className="gradient-text block mt-2">
              Completo y Especializado
            </span>
          </h2>
          <p
            className={`text-lg text-slate-600 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Desde consultas de rutina hasta emergencias, cubrimos todas las
            necesidades de salud de tu mascota con amor y profesionalismo.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">
          {services.map((service, index) => (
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
              <div
                className={`relative h-full p-7 rounded-3xl ${service.bgColor} border ${service.borderColor} shadow-lg hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2`}
              >
                {/* Emoji bg */}
                <div className="absolute top-4 right-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity group-hover:scale-125 transform duration-300">
                  {service.emoji}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                >
                  <service.icon className="text-white text-2xl" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-slate-800 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-5 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2.5 text-slate-700"
                    >
                      <FaPaw className="text-primary-400 text-xs flex-shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors group/link"
                >
                  Más información
                  <FaArrowRight className="text-sm group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
