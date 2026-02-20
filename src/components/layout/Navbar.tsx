"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaPaw } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#equipo", label: "Equipo" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#contacto", label: "Contacto" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed w-full transition-all duration-500 ${
          isOpen ? "z-[60]" : "z-50"
        } ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-primary-500/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div
                className={`relative transition-colors duration-300 ${
                  isScrolled ? "text-primary-500" : "text-white"
                }`}
              >
                <FaPaw className="text-3xl group-hover:scale-110 transition-transform group-hover:rotate-12" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-warm-400 rounded-full animate-heartbeat"></span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-xl font-extrabold transition-colors duration-300 ${
                    isScrolled ? "text-slate-800" : "text-white"
                  }`}
                >
                  Firo Vet
                </span>
                <span
                  className={`text-xs font-semibold transition-colors duration-300 ${
                    isScrolled ? "text-primary-500" : "text-white/90"
                  }`}
                >
                  Cuidado Animal con Corazón 🐾
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                    isScrolled
                      ? "text-slate-700 hover:bg-primary-50 hover:text-primary-600"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                className={`ml-4 px-6 py-2.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${
                  isScrolled
                    ? "bg-gradient-to-r from-primary-500 to-warm-500 text-white hover:shadow-lg hover:shadow-primary-500/30"
                    : "bg-white text-primary-600 hover:bg-white/90 hover:shadow-lg"
                }`}
              >
                🐾 Agendar Cita
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl relative z-[60] p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FaTimes
                  className={`transition-colors ${
                    isScrolled ? "text-slate-700" : "text-white"
                  }`}
                />
              ) : (
                <FaBars
                  className={`transition-colors ${
                    isScrolled ? "text-slate-700" : "text-white"
                  }`}
                />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-gradient-to-br from-primary-500 via-warm-500 to-primary-600 z-[55] transition-all duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Paw decorations */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <FaPaw className="absolute top-20 left-8 text-8xl text-white rotate-12" />
          <FaPaw className="absolute bottom-32 right-8 text-7xl text-white -rotate-12" />
          <FaPaw className="absolute top-1/2 left-1/2 text-9xl text-white rotate-45" />
        </div>

        <div className="flex flex-col items-center justify-center h-full space-y-6 px-4 relative z-10">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white text-2xl font-bold transition-all hover:text-warm-200 hover:scale-110"
              onClick={handleLinkClick}
              style={{
                animation: isOpen
                  ? `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                  : "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={handleLinkClick}
            className="mt-4 px-8 py-3 bg-white text-primary-600 rounded-full font-bold text-lg transition-all hover:bg-warm-100 hover:scale-110"
            style={{
              animation: isOpen
                ? `fadeInUp 0.5s ease-out ${navLinks.length * 0.1}s both`
                : "none",
            }}
          >
            🐾 Agendar Cita
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
