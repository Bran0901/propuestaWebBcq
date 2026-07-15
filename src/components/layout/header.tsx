"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';

const NAV_ITEMS = [
  { label: 'INICIO', href: '#inicio' },
  { label: 'NOSOTROS', href: '#nosotros' },
  { label: 'SERVICIOS', href: '#servicios' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Bloquea el scroll del fondo mientras el menú está abierto
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-40 transition-all duration-300">

      <nav className="mx-4 sm:mx-6 mt-4 px-5 sm:px-8 py-3 sm:py-4 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 flex justify-between items-center">

        {/* LOGO */}
        <a href="#header" className="cursor-pointer transition-transform hover:scale-105 active:scale-95 duration-300">
          <Image
            src="/images/logo2.png"
            alt="Logo"
            width={70}
            height={60}
            className="h-12 w-12 sm:h-auto sm:w-auto object-contain rounded-full border border-white/20 p-1 bg-white/5 backdrop-blur-sm"
          />
        </a>

        {/* Botón hamburguesa */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir menú"
          className="md:hidden text-white text-3xl cursor-pointer p-2"
        >
          ☰
        </button>

        {/* LINKS ESCRITORIO */}
        <ul className="hidden md:flex md:flex-row md:gap-8 md:text-sm md:text-gray-300 md:font-medium">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="relative py-2 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* BOTÓN CONTACTO ESCRITORIO */}
        <a href="#contacto" className="hidden md:block px-7 py-4 bg-white text-black text-sm font-semibold rounded-full hover:bg-gray-200 active:scale-95 transition-all">
          CONTACTO
        </a>
      </nav>

      {/* MENÚ MÓVIL — controlado por estado de React, no por CSS */}
      <div
        className={`
          fixed inset-0 z-[60] flex flex-col justify-center items-center
          bg-black/95 backdrop-blur-2xl
          transition-all duration-500 ease-out
          md:hidden
          ${isOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}
        `}
      >
        <button
          type="button"
          onClick={closeMenu}
          aria-label="Cerrar menú"
          className="absolute top-6 right-6 text-4xl text-white/80 cursor-pointer hover:text-white active:rotate-90 transition-all duration-300"
        >
          ✕
        </button>

        <ul className="flex flex-col items-center w-full">
          {NAV_ITEMS.map((item, i) => (
            <li
              key={item.label}
              className={`
                w-4/5 max-w-xs text-center border-b border-white/10 last:border-b-0
                transition-all duration-500 ease-out
                ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
              `}
              style={{ transitionDelay: isOpen ? `${100 + i * 90}ms` : '0ms' }}
            >
              <a
                href={item.href}
                onClick={closeMenu}
                className="block py-6 text-2xl font-medium tracking-wide text-white/90 active:text-white transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}

          <li
            className={`
              mt-10 transition-all duration-500 ease-out
              ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
            `}
            style={{ transitionDelay: isOpen ? `${100 + NAV_ITEMS.length * 90}ms` : '0ms' }}
          >
            <a
              href="#contacto"
              onClick={closeMenu}
              className="px-12 py-4 border border-white/70 text-white text-base font-medium tracking-wide rounded-full active:bg-white active:text-black transition-all duration-300"
            >
              CONTACTO
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
