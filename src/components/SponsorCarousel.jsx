import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const SponsorCarousel = () => {
  // Repetimos el logo de la alcaldía 4 veces para el carrusel
  const sponsors = [
    { id: 1, image: '/logosequipos/alcaldia.png', alt: 'Alcaldía de La Paz' },
    { id: 2, image: '/logosequipos/alcaldia.png', alt: 'Alcaldía de La Paz' },
    { id: 3, image: '/logosequipos/alcaldia.png', alt: 'Alcaldía de La Paz' },
    { id: 4, image: '/logosequipos/alcaldia.png', alt: 'Alcaldía de La Paz' }
  ];

  return (
    <section className="py-12 bg-lapaz-dark/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-display font-bold text-center mb-8 bg-gradient-bolivia bg-clip-text text-transparent">
          PATROCINADORES
        </h2>
        
        <div className="mb-8">
          <h3 className="text-center text-sm uppercase tracking-wider text-gray-400 mb-4">
            PATROCINADOR PRINCIPAL
          </h3>
          <div className="flex justify-center">
            <div className="bg-gray-800/50 rounded-lg p-8 w-full max-w-md flex items-center justify-center">
              <img 
                src="/logosequipos/alcaldia.png" 
                alt="Alcaldía de La Paz" 
                className="h-24 object-contain"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-12">
          <h3 className="text-center text-sm uppercase tracking-wider text-gray-400 mb-6">
            PATROCINADORES OFICIALES
          </h3>
          
          {/* Carrusel automático */}
          <div className="overflow-hidden relative">
            <motion.div
              className="flex gap-8 items-center"
              animate={{
                x: [0, -1200],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
            >
              {/* Duplicamos los sponsors para crear un efecto infinito */}
              {[...sponsors, ...sponsors].map((sponsor, index) => (
                <div 
                  key={`${sponsor.id}-${index}`} 
                  className="flex-shrink-0 bg-gray-800/30 rounded-lg p-4 w-64 h-32 flex items-center justify-center"
                >
                  <img 
                    src={sponsor.image} 
                    alt={sponsor.alt} 
                    className="h-16 object-contain hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorCarousel;
