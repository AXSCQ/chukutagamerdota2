import React from 'react';
import { motion } from 'framer-motion';

const Prizes = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-lapaz-dark to-lapaz-dark/80 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <img 
          src="/images/dota-map.png" 
          alt="Dota 2 Map" 
          className="absolute w-full h-full object-cover opacity-20"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold bg-gradient-bolivia bg-clip-text text-transparent mb-4">
            PREMIOS DEL TORNEO
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Los mejores equipos de Dota 2 de Bolivia competirán por premios especiales:
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-6xl md:text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-lapaz-turquoise via-lapaz-pink to-lapaz-gold animate-pulse-slow">
            SORPRESA
          </h3>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-b from-lapaz-gold/20 to-lapaz-gold/5 backdrop-blur-sm p-8 rounded-lg border border-lapaz-gold/30 text-center"
          >
            <div className="mb-4">
              <span className="text-xl font-display font-bold text-lapaz-gold">1ER LUGAR</span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">SORPRESA</span>
            </div>
            <div className="flex justify-center mb-4">
              <img src="/logosequipos/dota2.png" alt="Premio Sorpresa" className="h-32 object-contain opacity-80" />
            </div>
            <p className="text-sm text-gray-300">
              + Trofeo para el equipo
              <br />
              + Premios especiales para jugadores
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-b from-lapaz-turquoise/20 to-lapaz-turquoise/5 backdrop-blur-sm p-8 rounded-lg border border-lapaz-turquoise/30 text-center"
          >
            <div className="mb-4">
              <span className="text-xl font-display font-bold text-lapaz-turquoise">2DO LUGAR</span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">SORPRESA</span>
            </div>
            <div className="flex justify-center mb-4">
              <img src="/logosequipos/dota2.png" alt="Premio Sorpresa" className="h-32 object-contain opacity-70" />
            </div>
            <p className="text-sm text-gray-300">
              + Premios especiales para jugadores
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            viewport={{ once: true }}
            className="bg-gradient-to-b from-lapaz-pink/20 to-lapaz-pink/5 backdrop-blur-sm p-8 rounded-lg border border-lapaz-pink/30 text-center"
          >
            <div className="mb-4">
              <span className="text-xl font-display font-bold text-lapaz-pink">3ER LUGAR</span>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-display font-bold text-white">SORPRESA</span>
            </div>
            <div className="flex justify-center mb-4">
              <img src="/logosequipos/dota2.png" alt="Premio Sorpresa" className="h-32 object-contain opacity-60" />
            </div>
            <p className="text-sm text-gray-300">
              + Premios especiales para jugadores
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Prizes;
