import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function Features() {
  const features = [
    {
      title: "Desarrollo Ágil",
      description: "Implementación de metodologías para entregas rápidas y de calidad.",
      image: "/images/descarga2.jpg"
    },
    {
      title: "Diseño UI/UX",
      description: "Interfaces centradas en el usuario, intuitivas y modernas.",
      image: "/images/descarga2.jpg"
    },
    {
      title: "Optimización Web",
      description: "Sitios rápidos, escalables y listos para producción.",
      image: "/images/descarga2.jpg"
    }
  ];

  return (
    <section id="nosotros" className="scroll-mt-30 pt-10 py-24 px-6 bg-gray-900 w-full bg-gradient-to-b from-gray-950 to-gray-900">
      
      <div className="max-w-6xl mx-auto">
        {/* Título de la sección */}
        <Reveal from="up" className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Características</h2>
          <p className="text-gray-400">Soluciones enfocadas en alto rendimiento.</p>
        </Reveal>

        {/* Grid de tarjetas */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <Reveal from="up" delay={index * 150} key={index}>
              <div 
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 active:border-white/10 transition-all duration-300 group hover:-translate-y-2 active:-translate-y-2 hover:shadow-2xl active:shadow-2xl hover:shadow-black/50 active:shadow-black/50"
              >
                {/* Imagen de la tarjeta */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-500" 
                  />
                </div>
                
                {/* Contenido de la tarjeta */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 text-center">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed text-center">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}