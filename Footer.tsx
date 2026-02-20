"use client";

import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaw,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#equipo", label: "Equipo" },
    { href: "#testimonios", label: "Testimonios" },
  ];

  const services = [
    { label: "Consulta General" },
    { label: "Vacunación" },
    { label: "Cirugía" },
    { label: "Urgencias 24/7" },
    { label: "Estética Canina" },
  ];

  const socialLinks = [
    {
      icon: FaFacebook,
      href: "https://facebook.com/PatitasFelicesVet",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com/patitasfelicesvet",
      label: "Instagram",
    },
    {
      icon: FaTiktok,
      href: "https://tiktok.com/@patitasfelicesvet",
      label: "TikTok",
    },
    { icon: FaWhatsapp, href: "https://wa.me/5255500300", label: "WhatsApp" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Paw Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-10 left-10">
          <FaPaw className="text-9xl text-white rotate-12" />
        </div>
        <div className="absolute bottom-10 right-10">
          <FaPaw className="text-8xl text-white -rotate-12" />
        </div>
        <div className="absolute top-1/2 left-1/3">
          <FaPaw className="text-7xl text-white rotate-45" />
        </div>
      </div>

      {/* Top Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-12"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-primary-50/20"
          ></path>
        </svg>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 pt-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <FaPaw className="text-3xl text-primary-400 group-hover:scale-110 transition-transform group-hover:rotate-12" />
              <div className="flex flex-col">
                <span className="text-xl font-extrabold">Patitas Felices</span>
                <span className="text-xs text-primary-400 font-semibold">
                  Veterinaria & Cuidado Animal
                </span>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Cuidamos a quien más amas con tecnología moderna y mucho corazón.
              Tu mascota merece lo mejor y estamos aquí para dárselo.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center hover:bg-primary-500 transition-all hover:scale-110 hover:shadow-lg hover:shadow-primary-500/20"
                  aria-label={social.label}
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-primary-400 to-warm-400"></span>
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                  >
                    <FaPaw className="text-xs text-primary-500 group-hover:scale-150 group-hover:rotate-12 transition-transform" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-primary-400 to-warm-400"></span>
              Servicios
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <span className="text-gray-300 flex items-center gap-2">
                    <FaHeart className="text-primary-500 text-sm" />
                    {service.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-primary-400 to-warm-400"></span>
              Contacto
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+5255500300"
                  className="flex items-start gap-3 text-gray-300 hover:text-primary-400 transition-colors group"
                >
                  <FaPhone className="text-primary-500 mt-1 group-hover:scale-110 transition-transform" />
                  <span>
                    +52 555 000 0300
                    <span className="block text-xs text-gray-400">
                      Lun - Vie: 8:00 - 20:00
                    </span>
                    <span className="block text-xs text-warm-400 font-semibold">
                      Urgencias: 24/7
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@patitasfelices-vet.com"
                  className="flex items-start gap-3 text-gray-300 hover:text-primary-400 transition-colors group"
                >
                  <FaEnvelope className="text-primary-500 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="break-all">
                    contacto@patitasfelices-vet.com
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <FaMapMarkerAlt className="text-primary-500 mt-1 flex-shrink-0" />
                <span>
                  Av. de los Animales 234, Col. Jardines
                  <span className="block text-sm">CDMX, México 03100</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left flex items-center gap-1">
              © {currentYear} Patitas Felices Veterinaria. Hecho con{" "}
              <FaHeart className="text-primary-400 animate-heartbeat inline" />{" "}
              para los amantes de los animales.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacidad"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                Términos y Condiciones
              </Link>
            </div>
          </div>
          {/* Tribute */}
          <div className="mt-6 pt-4 border-t border-white/5 text-center">
            <p className="text-gray-500 text-xs flex items-center justify-center gap-1.5 italic">
              En memoria de Firo 🐾 — por siempre en nuestros corazones
              <FaHeart className="text-primary-400/60 text-[10px]" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
