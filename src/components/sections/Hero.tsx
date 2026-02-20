"use client";

import { FaPaw, FaHeart, FaShieldAlt, FaClock } from "react-icons/fa";

const Hero = () => {
  const benefits = [
    { icon: FaHeart, text: "Amor por los animales" },
    { icon: FaShieldAlt, text: "Veterinarios certificados" },
    { icon: FaClock, text: "Urgencias 24/7" },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-warm-500 to-primary-600">
        {/* Organic Blob Shapes */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute top-10 -left-10 w-80 h-80 bg-warm-400 rounded-full mix-blend-multiply filter blur-3xl animate-float"
          ></div>
          <div
            className="absolute top-40 right-10 w-96 h-96 bg-secondary-400 rounded-full mix-blend-multiply filter blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute -bottom-20 left-1/3 w-80 h-80 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>
      </div>

      {/* Floating Paw Prints Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-white/10 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.7}s`,
              fontSize: `${24 + (i % 4) * 12}px`,
              transform: `rotate(${-20 + i * 15}deg)`,
            }}
          >
            <FaPaw />
          </div>
        ))}
      </div>

      {/* Dot Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <pattern
            id="pawPattern"
            x="0"
            y="0"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="25" cy="25" r="1.5" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pawPattern)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 pb-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-bold border border-white/30">
              <FaPaw className="animate-paw-print" />
              Cuidamos a quien más amas
              <FaHeart className="text-red-300 animate-heartbeat" />
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight animate-slide-up">
            Tu Mascota
            <span className="block mt-2">
              <span className="relative inline-block">
                Merece lo
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8C50 2 100 2 150 6C200 10 250 4 298 8" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-200 to-yellow-200">
                Mejor
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Salud, amor y tecnología de vanguardia para el bienestar de tu
            compañero peludo. Veterinarios apasionados que tratan a tu mascota
            como si fuera suya.
          </p>

          {/* Benefits Pills */}
          <div
            className="flex flex-wrap justify-center gap-4 mb-12 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 bg-white/15 backdrop-blur-md px-5 py-3 rounded-full border border-white/20 hover:bg-white/25 transition-all hover:scale-105 cursor-default"
              >
                <benefit.icon className="text-warm-200" />
                <span className="text-white font-semibold text-sm">
                  {benefit.text}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-scale-in"
            style={{ animationDelay: "0.4s" }}
          >
            <a
              href="#contacto"
              className="group relative px-10 py-5 bg-white text-primary-600 rounded-full font-extrabold text-lg transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-white/20 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2 group-hover:opacity-0 transition-opacity">
                <FaPaw /> Agendar Consulta
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary-400 to-nature-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20 font-extrabold gap-2">
                <FaHeart className="animate-heartbeat" /> ¡Reservar Ahora!
              </span>
            </a>
            <a
              href="#servicios"
              className="flex items-center gap-3 px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 border-2 border-white/30"
            >
              <span className="text-2xl">🐾</span>
              Nuestros Servicios
            </a>
          </div>

          {/* Stats with Animal Emojis */}
          <div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { number: "10+", label: "Años Cuidando Mascotas", emoji: "🏥" },
              { number: "5000+", label: "Mascotas Atendidas", emoji: "🐕" },
              { number: "24/7", label: "Urgencias Disponibles", emoji: "🚨" },
              { number: "99%", label: "Familias Satisfechas", emoji: "❤️" },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center group cursor-default hover:scale-105 transition-transform"
              >
                <div className="text-3xl mb-2 group-hover:scale-125 transition-transform">
                  {stat.emoji}
                </div>
                <div className="text-3xl md:text-4xl font-black text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-16 md:h-24"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            className="fill-white opacity-10"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            className="fill-white opacity-5"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="fill-[#fffbf5]"
          ></path>
        </svg>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-28 md:bottom-32 left-1/2 transform -translate-x-1/2 z-20 animate-fade-in"
        style={{ animationDelay: "0.6s" }}
      >
        <div className="flex flex-col items-center gap-2 text-white/80">
          <span className="text-sm font-semibold">Descubre más</span>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
