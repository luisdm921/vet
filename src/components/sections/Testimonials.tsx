"use client";

import { useEffect, useRef, useState } from "react";
import { FaStar, FaPaw, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Andrea Martínez",
    pet: "Max - Golden Retriever",
    petEmoji: "🐕",
    rating: 5,
    text: "Increíble atención. Max tuvo una emergencia a las 3am y nos atendieron de inmediato. El equipo es súper profesional y se nota que aman lo que hacen. ¡Max está mejor que nunca!",
    image: null,
  },
  {
    name: "Carlos Ramírez",
    pet: "Luna - Gata Persa",
    petEmoji: "🐱",
    rating: 5,
    text: "Luna es muy nerviosa en las veterinarias, pero aquí la trataron con tanta dulzura que ahora no le importa ir. La Dra. García es maravillosa con los gatitos. Totalmente recomendado.",
    image: null,
  },
  {
    name: "Familia Gutiérrez",
    pet: "Rocky & Coco",
    petEmoji: "🐶",
    rating: 5,
    text: "Llevamos a nuestros dos perritos aquí desde cachorros. El servicio de vacunación es puntual y siempre nos explican todo con paciencia. Las instalaciones son impecables.",
    image: null,
  },
  {
    name: "Sofía Hernández",
    pet: "Michi - Gato Siamés",
    petEmoji: "😺",
    rating: 5,
    text: "Michi tuvo que ser operado y estaba muy preocupada. El Dr. Sánchez me explicó todo el procedimiento y el seguimiento post-operatorio fue excelente. Mi gatito se recuperó rapidísimo.",
    image: null,
  },
  {
    name: "Diego López",
    pet: "Thor - Bulldog Francés",
    petEmoji: "🐾",
    rating: 5,
    text: "Thor tenía problemas de piel y ningún veterinario había dado con el tratamiento correcto. Aquí encontraron la solución en la primera consulta. ¡Milagro! Su pelo creció hermoso.",
    image: null,
  },
  {
    name: "María Fernanda V.",
    pet: "Pelusa - Coneja",
    petEmoji: "🐰",
    rating: 5,
    text: "No muchas veterinarias atienden conejos y aquí lo hacen con total profesionalismo. Pelusa recibe la mejor atención y el equipo siempre está al pendiente de ella.",
    image: null,
  },
];

const Testimonials = () => {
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
      id="testimonios"
      className="py-24 bg-gradient-to-b from-primary-50/30 to-white relative overflow-hidden"
      ref={ref}
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-primary-500/5 text-[150px] rotate-12">
          <FaPaw />
        </div>
        <div className="absolute bottom-10 right-10 text-warm-500/5 text-[120px] -rotate-12">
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
              <span>⭐</span> Testimonios
            </span>
          </div>
          <h2
            className={`text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            Lo Que Dicen
            <span className="gradient-text block mt-2">
              Las Familias Peludas
            </span>
          </h2>
          <p
            className={`text-lg text-slate-600 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            La satisfacción de nuestras familias de cuatro patas y sus humanos
            es nuestra mayor recompensa.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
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
              <div className="relative h-full bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 p-7 border border-slate-100 overflow-hidden">
                {/* Quote decoration */}
                <div className="absolute top-4 right-4 text-primary-100 text-4xl">
                  <FaQuoteLeft />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar
                      key={i}
                      className="text-warm-400 text-sm"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-slate-600 leading-relaxed mb-6 relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-warm-100 flex items-center justify-center text-2xl">
                    {testimonial.petEmoji}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-primary-500 text-xs font-semibold flex items-center gap-1">
                      <FaPaw className="text-[8px]" />
                      {testimonial.pet}
                    </p>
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

export default Testimonials;
