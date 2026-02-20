"use client";

import { useEffect, useRef, useState } from "react";
import { FaPaw, FaGraduationCap, FaHeart } from "react-icons/fa";

const teamMembers = [
  {
    name: "Dra. María López",
    role: "Directora Médica",
    specialty: "Medicina Interna & Cirugía",
    emoji: "👩‍⚕️",
    education: "UNAM - MVZ con Maestría en Cirugía",
    passion: "Rescate de animales callejeros",
    color: "from-primary-500 to-warm-500",
    bgColor: "from-primary-50 to-warm-50",
  },
  {
    name: "Dr. Roberto Sánchez",
    role: "Cirujano Veterinario",
    specialty: "Traumatología & Ortopedia",
    emoji: "👨‍⚕️",
    education: "UAM - Especialista en Ortopedia Animal",
    passion: "Rehabilitación de mascotas con discapacidad",
    color: "from-secondary-500 to-nature-500",
    bgColor: "from-secondary-50 to-nature-50",
  },
  {
    name: "Dra. Ana García",
    role: "Dermatóloga Veterinaria",
    specialty: "Dermatología & Alergias",
    emoji: "👩‍⚕️",
    education: "IPN - Especialista en Dermatología Animal",
    passion: "Terapia asistida con animales",
    color: "from-accent-500 to-accent-600",
    bgColor: "from-accent-50 to-purple-50",
  },
  {
    name: "MVZ. Luis Hernández",
    role: "Nutrición & Bienestar",
    specialty: "Nutrición Animal & Medicina Preventiva",
    emoji: "👨‍⚕️",
    education: "UNAM - Maestría en Nutrición Animal",
    passion: "Educación sobre tenencia responsable",
    color: "from-warm-500 to-primary-400",
    bgColor: "from-warm-50 to-primary-50",
  },
];

const Team = () => {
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
      id="equipo"
      className="py-24 bg-gradient-to-b from-white to-primary-50/30 relative overflow-hidden"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-20 text-primary-500/5 text-[200px]">
          <FaPaw />
        </div>
        <div className="absolute bottom-20 left-20 text-warm-500/5 text-[150px] rotate-45">
          <FaPaw />
        </div>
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
              <span>👨‍⚕️</span> Nuestro Equipo
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Profesionales que
            <span className="gradient-text block mt-2">
              Aman a los Animales
            </span>
          </h2>
          <p
            className={`text-lg text-slate-600 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Un equipo multidisciplinario de veterinarios apasionados, dedicados
            al bienestar de tu mascota en cada consulta.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {teamMembers.map((member, index) => (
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
                {/* Top gradient band */}
                <div className={`h-2 bg-gradient-to-r ${member.color}`}></div>

                <div className="p-7">
                  {/* Avatar area */}
                  <div className="relative mb-6">
                    <div
                      className={`w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br ${member.bgColor} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                    >
                      <span className="text-5xl">{member.emoji}</span>
                    </div>
                    {/* Paw badge */}
                    <div
                      className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center shadow-md`}
                    >
                      <FaPaw className="text-white text-xs" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center">
                    <h3 className="text-lg font-extrabold text-slate-800 mb-1">
                      {member.name}
                    </h3>
                    <p
                      className={`text-sm font-bold bg-gradient-to-r ${member.color} bg-clip-text text-transparent mb-3`}
                    >
                      {member.role}
                    </p>
                    <p className="text-sm text-slate-600 font-medium mb-4">
                      {member.specialty}
                    </p>

                    {/* Education */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 justify-center">
                      <FaGraduationCap className="text-primary-400" />
                      <span>{member.education}</span>
                    </div>

                    {/* Passion */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
                      <FaHeart className="text-red-400" />
                      <span>{member.passion}</span>
                    </div>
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

export default Team;
