"use client";

import { useEffect, useRef, useState } from "react";
import { FaHeartbeat, FaAward, FaPaw, FaMicroscope } from "react-icons/fa";

const About = () => {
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

  const highlights = [
    {
      icon: FaHeartbeat,
      title: "Atención con Amor",
      description:
        "Cada mascota recibe un trato amoroso y personalizado, como si fuera nuestra.",
    },
    {
      icon: FaAward,
      title: "Veterinarios Certificados",
      description:
        "Equipo de especialistas con certificaciones nacionales e internacionales.",
    },
    {
      icon: FaMicroscope,
      title: "Diagnóstico Avanzado",
      description:
        "Laboratorio propio con tecnología de punta para resultados precisos.",
    },
    {
      icon: FaPaw,
      title: "Cuidado Integral",
      description:
        "Desde cachorros hasta mascotas senior, cubrimos todas las etapas de su vida.",
    },
  ];

  return (
    <section
      id="nosotros"
      className="py-24 bg-white relative overflow-hidden"
      ref={ref}
    >
      {/* Subtle paw background */}
      <div className="absolute inset-0 paw-bg opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Side with creative frame */}
            <div
              className={`relative transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="relative">
                {/* Main Image */}
                <div className="relative h-[520px] rounded-3xl overflow-hidden shadow-2xl shadow-primary-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-warm-500/10 z-10"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-200 via-warm-100 to-secondary-200 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-9xl">🐕</span>
                      <p className="text-primary-600 font-bold mt-4 text-lg">
                        Imagen del equipo veterinario
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Card - Experience */}
                <div className="absolute -bottom-6 -right-6 md:right-4 bg-white rounded-2xl shadow-xl p-5 border border-primary-100 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-warm-500 flex items-center justify-center">
                      <span className="text-white text-2xl font-black">
                        10+
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Años de</p>
                      <p className="text-primary-600 font-semibold text-sm">
                        Experiencia
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Card - Happy pets */}
                <div
                  className="absolute -top-4 -left-4 md:left-4 bg-white rounded-2xl shadow-xl p-4 border border-secondary-100 animate-float"
                  style={{ animationDelay: "1.5s" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">🐾</span>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">5,000+</p>
                      <p className="text-secondary-600 font-semibold text-xs">
                        Mascotas Felices
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary-500 rounded-full opacity-10 blur-3xl"></div>
              <div className="absolute -top-8 -left-8 w-40 h-40 bg-warm-500 rounded-full opacity-10 blur-3xl"></div>
            </div>

            {/* Content Side */}
            <div
              className={`transition-all duration-700 delay-200 ${
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-100 to-warm-100 text-primary-700 rounded-full text-sm font-bold border border-primary-200/50">
                  <span>🏥</span> Sobre Nosotros
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 leading-tight">
                Dra. María López
                <span className="block text-2xl text-primary-500 mt-2 font-bold">
                  Médica Veterinaria Zootecnista
                </span>
              </h2>

              <p className="text-lg text-slate-600 mb-5 leading-relaxed">
                Con más de 10 años dedicados al cuidado animal, fundamos{" "}
                <strong className="text-primary-600">Firo Vet</strong> con la
                misión de ofrecer atención veterinaria de excelencia combinada
                con un amor genuino por cada mascota que cruza nuestras puertas.
              </p>

              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Creemos que cada mascota es un miembro más de la familia. Por
                eso, nuestro equipo trata a cada paciente con la misma
                dedicación y cariño que daríamos a los nuestros. 💛
              </p>

              {/* Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-5">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className={`group flex gap-4 p-4 rounded-2xl hover:bg-primary-50/50 transition-all duration-500 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{
                      transitionDelay: `${400 + index * 100}ms`,
                    }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-100 to-warm-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <item.icon className="text-primary-600 text-xl" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary-500 to-warm-500 text-white rounded-full font-bold hover:shadow-xl hover:shadow-primary-500/20 transition-all transform hover:scale-105"
                >
                  <FaPaw className="animate-paw-print" />
                  Conoce a Nuestro Equipo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
