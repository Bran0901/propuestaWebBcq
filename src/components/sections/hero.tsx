import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function Hero() {
  return (
    <section id="inicio" className="scroll-mt-30 pt-10 min-h-[80vh] flex items-center justify-center px-6 py-16 sm:py-20 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* Columna Izquierda: Texto */}
        <Reveal from="left" className="space-y-6 text-center md:text-left">
          <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest text-gray-400 uppercase border border-gray-700 rounded-full transition-all hover:border-white hover:text-white active:border-white active:text-white cursor-default animate-float">
            Software Developer
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Innovación y código <br />
            <span className="text-gray-500">en cada línea.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed text-justify">
            Ingeniero en Tecnologías de la Información especializado en desarrollo 
            multiplataforma. Transformo ideas complejas en soluciones digitales 
            funcionales, intuitivas y modernas.
          </p>
          <div className="flex gap-4 pt-4 justify-center md:justify-start">
              <button className="relative px-8 py-3 bg-white text-black font-medium rounded-full overflow-hidden transition-all duration-300 hover:bg-gray-200 hover:scale-105 active:scale-95 group">
                {/* Barrido de brillo (shimmer) al pasar el mouse o al tocar */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full group-active:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-black/10 to-transparent"></span>
                <span className="relative z-10 uppercase tracking-widest text-sm">DISPONIBLE</span>
              </button>
          </div>
        </Reveal>

        {/* Columna Derecha: Imagen */}
        <Reveal from="right" delay={150} className="relative h-[280px] sm:h-[340px] md:h-[400px] w-full rounded-3xl overflow-hidden border border-white/10 group">
          {/* Fondo de desenfoque detrás de la imagen (efecto glow) */}
          <div className="absolute inset-0 bg-white/20 blur-[100px] group-hover:bg-white/30 group-active:bg-white/30 transition-all"></div>
          
          <Image 
            src="/images/descarga2.jpg"
            alt="Desarrollo de Software"
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 group-active:scale-110 group-active:brightness-110"
          />
        </Reveal>

      </div>
    </section>
  );
}
