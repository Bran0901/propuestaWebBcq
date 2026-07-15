import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function Footer() {
  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Bran0901', icon: '/icons/github.svg' },
    { name: 'X', url: 'https://x.com/', icon: '/icons/X.svg' },
    { name: 'Facebook', url: 'https://es-la.facebook.com/', icon: '/icons/facebook.svg' },
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: '/icons/instagram.svg' },
  ];

  const whatsappNumber = "524551035982";
  const whatsappMessage = encodeURIComponent("Hola, me pongo en contacto contigo para solicitar información sobre un posible proyecto. ¡Espero tu respuesta!");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="bg-gray-950 w-full border-t border-white/10 pt-16 pb-8">
      <footer className="max-w-xl mx-auto px-6 flex flex-col items-center gap-12 text-center">
        
        {/* Llamado a la acción */}
        <Reveal from="up" className="space-y-6">
          <h3 className="text-white text-2xl font-bold">¿Tienes un proyecto en mente?</h3>
          <p className="text-gray-400 text-sm text-center">
            Estoy disponible para nuevas oportunidades. ¡Hablemos y creemos algo increíble juntos!
          </p>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 active:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/5"
          >
            Contactar por WhatsApp
          </a>
        </Reveal>

        {/* Redes Sociales Centradas y con alto contraste */}
        <Reveal from="up" delay={150} className="flex gap-6">
          {socialLinks.map((social) => (
            <a 
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              // CAMBIO: Borde blanco tenue para que resalte, fondo más claro al pasar el mouse o tocar
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white active:bg-white transition-all duration-300 group hover:-translate-y-1 active:-translate-y-1"
            >
              <Image 
                src={social.icon} 
                alt={social.name} 
                width={22} 
                height={22} 
                // CAMBIO: Clase 'invert' hace que los iconos negros se vuelvan blancos automáticamente
                className="invert opacity-80 group-hover:invert-0 group-active:invert-0 transition-all"
              />
            </a>
          ))}
        </Reveal>

        {/* Copyright */}
        <div className="text-gray-600 text-xs">
          <p>© 2026 Brandon Constantino Quintana. Desarrollador de Software.</p>
        </div>
      </footer>
    </section>
  );
}