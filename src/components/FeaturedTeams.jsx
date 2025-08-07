import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Datos de equipos favoritos (por definirse)
const teamsData = [
  {
    id: 1,
    name: 'Favorito 1',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  },
  {
    id: 2,
    name: 'Favorito 2',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  },
  {
    id: 3,
    name: 'Favorito 3',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  },
  {
    id: 4,
    name: 'Favorito 4',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  },
  {
    id: 5,
    name: 'Favorito 5',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  },
  {
    id: 6,
    name: 'Favorito 6',
    logo: '/logosequipos/dota2.png',
    country: 'Bolivia',
    status: 'Por definirse'
  }
];

const FeaturedTeams = () => {
  const [activeTeam, setActiveTeam] = useState(null);
  
  return (
    <section className="py-20 bg-gradient-to-b from-lapaz-dark/90 to-lapaz-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <img 
          src="/images/dota-heroes.png" 
          alt="Dota 2 Heroes" 
          className="absolute h-full object-cover opacity-20"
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
            EQUIPOS FAVORITOS
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Pronto conoceremos a los equipos que competirán en el torneo Chukuta Gamer Dota 2
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {teamsData.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-b from-lapaz-dark/80 to-black/80 backdrop-blur-sm p-4 rounded-lg border ${activeTeam === team.id ? 'border-lapaz-turquoise' : 'border-gray-800'} cursor-pointer hover:border-lapaz-gold/50 transition-all duration-300`}
              onClick={() => setActiveTeam(team.id === activeTeam ? null : team.id)}
            >
              <div className="aspect-square flex items-center justify-center mb-3">
                <img src={team.logo} alt={team.name} className="max-h-full max-w-full object-contain" />
              </div>
              <h3 className="text-center text-sm md:text-base font-medium text-white truncate">
                {team.name}
              </h3>
              <p className="text-center text-xs text-gray-400">{team.country}</p>
            </motion.div>
          ))}
        </div>
        
        {activeTeam && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-r from-lapaz-dark to-black/80 backdrop-blur-sm p-6 rounded-lg border border-lapaz-turquoise/30 mb-8"
          >
            {teamsData.filter(team => team.id === activeTeam).map(team => (
              <div key={team.id} className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="w-32 h-32 flex-shrink-0">
                  <img src={team.logo} alt={team.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-display font-bold text-lapaz-gold mb-2">{team.name}</h3>
                  <p className="text-gray-400 mb-4">País: {team.country}</p>
                  <div className="bg-lapaz-dark/50 p-6 rounded-lg border border-lapaz-pink/20">
                    <h4 className="text-xl font-medium text-lapaz-pink mb-2">Estado:</h4>
                    <p className="text-2xl font-bold text-white">{team.status}</p>
                    <p className="mt-4 text-gray-400">El sorteo de equipos se realizará próximamente</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
        
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a 
              href="/equipos" 
              className="inline-block bg-gradient-to-r from-lapaz-dark to-lapaz-dark/80 border-2 border-lapaz-gold text-lapaz-gold hover:bg-lapaz-gold/10 font-bold py-3 px-8 rounded-md transition-colors"
            >
              VER LISTADO DE EQUIPOS
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTeams;
