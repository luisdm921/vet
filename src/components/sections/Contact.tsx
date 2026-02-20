"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaAmbulance,
  FaPaw,
} from "react-icons/fa";

const Contact = () => {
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

  const contactMethods = [
    {
      icon: FaPhone,
      title: "Llámanos",
      detail: "+52 555 000 0300",
      subtitle: "Lun - Vie: 8:00 - 20:00",
      href: "tel:+5255500300",
      color: "from-primary-500 to-warm-500",
      bg: "from-primary-50 to-warm-50",
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      detail: "+52 555 000 0300",
      subtitle: "Respuesta inmediata",
      href: "https://wa.me/5255500300?text=Hola!%20Me%20gustaría%20agendar%20una%20consulta%20para%20mi%20mascota%20🐾",
      color: "from-green-500 to-green-600",
      bg: "from-green-50 to-emerald-50",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      detail: "contacto@firovet.com",
      subtitle: "Respondemos en 24h",
      href: "mailto:contacto@firovet.com",
      color: "from-secondary-500 to-nature-500",
      bg: "from-secondary-50 to-nature-50",
    },
    {
      icon: FaAmbulance,
      title: "Urgencias 24/7",
      detail: "+52 555 000 0301",
      subtitle: "Emergencias las 24 horas",
      href: "tel:+5255500301",
      color: "from-red-500 to-primary-500",
      bg: "from-red-50 to-primary-50",
    },
  ];

  return (
    <section
      id="contacto"
      className="py-24 bg-gradient-to-b from-white to-primary-50/40 relative overflow-hidden"
      ref={ref}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 text-primary-500/5 text-[180px]">
          <FaPaw />
        </div>
        <div className="absolute bottom-20 left-10 text-warm-500/5 text-[130px] rotate-45">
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
              <span>📍</span> Contacto
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            ¿Tu Mascota Necesita
            <span className="gradient-text block mt-2">
              Atención Veterinaria?
            </span>
          </h2>
          <p
            className={`text-lg text-slate-600 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Estamos listos para cuidar a tu compañero peludo. Contáctanos por el
            medio que prefieras y agenda tu cita hoy mismo.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Methods */}
            <div className="grid sm:grid-cols-2 gap-5">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    method.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`group block p-6 rounded-3xl bg-gradient-to-br ${method.bg} border border-white/80 shadow-lg hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                  style={{
                    transitionDelay: `${300 + index * 100}ms`,
                  }}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                  >
                    <method.icon className="text-white text-xl" />
                  </div>
                  <h3 className="font-extrabold text-slate-800 mb-1">
                    {method.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 mb-1">
                    {method.detail}
                  </p>
                  <p className="text-xs text-slate-500">{method.subtitle}</p>
                </a>
              ))}
            </div>

            {/* Map & Info Card */}
            <div
              className={`transition-all duration-700 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 h-full">
                {/* Map placeholder */}
                <div className="h-64 bg-gradient-to-br from-primary-100 via-warm-50 to-secondary-100 flex items-center justify-center relative">
                  <div className="text-center">
                    <span className="text-6xl mb-2 block">📍</span>
                    <p className="text-slate-600 font-semibold">
                      Google Maps iframe aquí
                    </p>
                  </div>
                  {/* Floating paw */}
                  <div className="absolute bottom-3 right-3 text-primary-500/20 text-3xl rotate-12">
                    <FaPaw />
                  </div>
                </div>

                {/* Address info */}
                <div className="p-7">
                  <h3 className="font-extrabold text-lg text-slate-800 mb-4 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-primary-500" />
                    Nuestra Ubicación
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    Av. de los Animales 234, Col. Jardines
                    <br />
                    Delegación Benito Juárez, CDMX, México 03100
                  </p>

                  <div className="flex items-start gap-3 text-slate-600 mb-3">
                    <FaClock className="text-primary-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-sm">
                        Horario de Consultas
                      </p>
                      <p className="text-sm">Lun - Vie: 8:00 - 20:00</p>
                      <p className="text-sm">Sábados: 9:00 - 15:00</p>
                      <p className="text-sm text-red-500 font-bold mt-1">
                        🚨 Urgencias: 24/7
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 px-6 py-3 bg-gradient-to-r from-primary-500 to-warm-500 text-white rounded-full font-bold hover:shadow-xl hover:shadow-primary-500/20 transition-all transform hover:scale-105 text-sm"
                  >
                    <FaMapMarkerAlt />
                    Cómo Llegar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div
          className={`mt-16 max-w-5xl mx-auto transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative bg-gradient-to-r from-primary-500 via-warm-500 to-primary-600 rounded-3xl p-10 md:p-14 text-center overflow-hidden shadow-2xl shadow-primary-500/20">
            {/* Background paws */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <FaPaw
                  key={i}
                  className="absolute text-white/5"
                  style={{
                    left: `${10 + i * 15}%`,
                    top: `${20 + (i % 3) * 25}%`,
                    fontSize: `${30 + i * 8}px`,
                    transform: `rotate(${-20 + i * 30}deg)`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                ¡Tu Mascota Merece la Mejor Atención! 🐾
              </h3>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Primera consulta con{" "}
                <span className="font-black text-warm-200 text-xl">
                  20% de descuento
                </span>
                . Agenda hoy y dale a tu compañero el cuidado que se merece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+5255500300"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-full font-extrabold text-lg hover:shadow-2xl hover:shadow-white/20 transition-all transform hover:scale-105"
                >
                  <FaPhone />
                  Llamar Ahora
                </a>
                <a
                  href="https://wa.me/5255500300?text=Hola!%20Quiero%20agendar%20una%20consulta%20🐾"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white rounded-full font-extrabold text-lg hover:bg-green-600 hover:shadow-2xl hover:shadow-green-500/30 transition-all transform hover:scale-105"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
