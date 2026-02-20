"use client";

import { useEffect, useRef, useState } from "react";
import { FaPaw, FaDog, FaCat, FaKiwiBird, FaHeart } from "react-icons/fa";

const petTypes = [
  {
    emoji: "🐕",
    icon: FaDog,
    name: "Perros",
    description: "Todas las razas y tamaños. Desde cachorros hasta seniors.",
    specialties: ["Vacunación", "Esterilización", "Desparasitación", "Cirugía"],
    gradient: "from-primary-500 to-warm-500",
    bg: "from-primary-50 to-warm-50",
  },
  {
    emoji: "🐱",
    icon: FaCat,
    name: "Gatos",
    description: "Atención especializada en felinos con ambiente tranquilo.",
    specialties: ["Medicina felina", "Dermatología", "Nutrición", "Vacunas"],
    gradient: "from-accent-500 to-accent-600",
    bg: "from-accent-50 to-purple-50",
  },
  {
    emoji: "🐰",
    icon: FaPaw,
    name: "Mascotas Exóticas",
    description: "Conejos, hámsters, aves y reptiles también son bienvenidos.",
    specialties: ["Consulta general", "Nutrición", "Manejo", "Prevención"],
    gradient: "from-secondary-500 to-nature-500",
    bg: "from-secondary-50 to-nature-50",
  },
  {
    emoji: "🐦",
    icon: FaKiwiBird,
    name: "Aves",
    description: "Cuidado especializado para aves domésticas y ornamentales.",
    specialties: [
      "Diagnóstico",
      "Nutrición aviar",
      "Corte de plumas",
      "Revisiones",
    ],
    gradient: "from-warm-500 to-primary-400",
    bg: "from-warm-50 to-primary-50",
  },
];

const PetTypes = () => {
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
    <section className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 paw-bg opacity-30"></div>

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
              <span>🐾</span> Todas las Especies
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Atendemos a
            <span className="gradient-text-green block mt-2">
              Todas las Mascotas
            </span>
          </h2>
          <p
            className={`text-lg text-slate-600 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            No importa si tiene patas, alas o escamas — cada mascota recibe
            atención especializada y un trato lleno de amor.
          </p>
        </div>

        {/* Pet Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 max-w-7xl mx-auto">
          {petTypes.map((pet, index) => (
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
              <div className="relative h-full bg-white rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-3 overflow-hidden border border-slate-100">
                {/* Top gradient */}
                <div
                  className={`h-32 bg-gradient-to-br ${pet.bg} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="text-7xl group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300">
                    {pet.emoji}
                  </div>
                  {/* Floating hearts */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FaHeart className="text-red-400/40 text-lg animate-heartbeat" />
                  </div>
                </div>

                <div className="p-6">
                  <h3
                    className={`text-xl font-extrabold mb-2 bg-gradient-to-r ${pet.gradient} bg-clip-text text-transparent`}
                  >
                    {pet.name}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                    {pet.description}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2">
                    {pet.specialties.map((specialty, i) => (
                      <span
                        key={i}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-r ${pet.bg} text-slate-700`}
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetTypes;
