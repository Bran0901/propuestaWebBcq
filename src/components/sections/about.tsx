import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function About() {
  return (
    <section id="servicios" className="scroll-mt-30 pt-10 py-24 px-6 bg-gray-900 w-full bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LADO IZQUIERDO: Imágenes con doble evento (hover/active) */}
        <div className="flex justify-center items-center gap-3 sm:gap-8 py-10">
  
          {/* Imagen 1 */}
          <Reveal from="up" delay={0} className="bg-gray-800 p-1.5 sm:p-2 rounded-lg border border-white/5 hover:-rotate-6 active:-rotate-6 transition-transform duration-500 shadow-xl">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/descarga.jpg" alt="Imagen 1" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

          {/* Imagen 2 (Rotación central) */}
          <Reveal from="up" delay={150} className="bg-gray-800 p-1.5 sm:p-2 rounded-lg border border-white/5 hover:rotate-6 active:rotate-6 transition-transform duration-500 shadow-xl">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/descarga.jpg" alt="Imagen 2" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

          {/* Imagen 3 */}
          <Reveal from="up" delay={300} className="bg-gray-800 p-1.5 sm:p-2 rounded-lg border border-white/5 hover:-rotate-6 active:-rotate-6 transition-transform duration-500 shadow-xl">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/descarga.jpg" alt="Imagen 3" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

        </div>

        {/* LADO DERECHO: Texto */}
        <Reveal from="right" delay={100} className="text-center md:text-left">
          <h2 className="text-3xl font-bold mb-6 text-white">Sobre mí</h2>
          <p className="text-gray-400 leading-relaxed mb-4 text-justify">
            Como ingeniero en Tecnologías de la Información, mi enfoque siempre ha 
            sido crear soluciones tecnológicas que no solo funcionen bien, sino que sean 
            intuitivas y agradables para el usuario final.
          </p>
          <p className="text-gray-400 leading-relaxed text-justify">
            Me apasiona el desarrollo multiplataforma y me mantengo en constante 
            aprendizaje para adaptarme a entornos dinámicos y tecnológicos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
