import Reveal from '@/components/ui/reveal';

export default function Contact() {
  const infoCards = [
    { icon: '📍', label: 'Ubicación', value: 'Morelia, Michoacan' },
    { icon: '✉️', label: 'Correo', value: 'quintanabrandon1@gmail.com' },
    { icon: '☎️', label: 'Teléfono', value: '+52 455 103 5982' },
  ];

  return (
    <section id="contacto" className="scroll-mt-30 pt-10 py-24 px-6 bg-gradient-to-b from-gray-950 to-gray-900 w-full">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Columna 1: Información de la Empresa */}
        <Reveal from="left" className="space-y-8 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Información de Contacto</h2>
          <p className="text-gray-400 text-justify">
            Estamos ubicados estratégicamente para atender tus necesidades tecnológicas. 
            No dudes en visitarnos o contactarnos a través de nuestros canales oficiales.
          </p>
          
          <div className="space-y-4">
            {infoCards.map((card, i) => (
              <Reveal from="up" delay={i * 120} key={card.label}>
                <div className="p-4 bg-gray-900 rounded-2xl border border-white/5 hover:border-white/20 active:border-white/20 hover:-translate-y-0.5 active:-translate-y-0.5 transition-all duration-300">
                  <h4 className="text-white font-semibold">{card.icon} {card.label}</h4>
                  <p className="text-gray-400 text-sm">{card.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Columna 2: Espacio para Mapa / Formulario */}
        <Reveal from="right" delay={150} className="h-[280px] sm:h-[340px] md:h-[400px] w-full bg-gray-900 rounded-3xl border border-white/10 flex items-center justify-center text-gray-500 overflow-hidden relative">
          {/* Aquí puedes integrar un iframe de Google Maps o un formulario */}
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4202.444155115872!2d-101.19144103563522!3d19.705481613090353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842d0e71a95bc4ed%3A0xaf13bc43e8e69af7!2sCatedral%20de%20Morelia!5e0!3m2!1ses-419!2smx!4v1783748663019!5m2!1ses-419!2smx" className="w-full h-full" />
        </Reveal>

      </div>
    </section>
  );
}
