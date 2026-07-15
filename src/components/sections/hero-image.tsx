import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function HeroImage() {
  return (
    <section id="header" className="scroll-mt-30 pt-10 relative w-full h-[90vh] sm:h-[95vh] flex items-end p-6 sm:p-10 md:p-12 overflow-hidden">
      {/* Imagen de fondo con capa oscura para contraste + zoom lento (Ken Burns) */}
      <Image 
        src="/images/descarga.jpg" 
        alt="Background" 
        fill 
        className="object-cover animate-zoom-slow"
        priority
      />
      <div className="absolute inset-0 bg-black/40"></div> {/* Capa de opacidad */}

      {/* Botón de contacto posicionado */}
      <Reveal from="up" delay={200} className="relative z-10">
        <button className="relative px-8 py-3 bg-transparent border border-white/20 text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:border-white/60 hover:scale-105 active:scale-95 group">
            {/* Fondo que aparece al pasar el mouse o al tocar */}
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity"></span>
            <span className="relative z-10 uppercase tracking-widest text-sm">Acerca de</span>
        </button>
      </Reveal>
    </section>
  );
}
