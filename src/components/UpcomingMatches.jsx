import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Datos para los partidos (por definirse)
const matchesData = [
  {
    id: 1,
    date: '2025-08-09',
    timeStatus: 'Por definir',
    team1: {
      name: 'Equipo 1',
      logo: '/logosequipos/dota2.png',
    },
    team2: {
      name: 'Equipo 2',
      logo: '/logosequipos/dota2.png',
    },
    format: 'Bo3',
    stage: 'Fase de Grupos - Grupo A',
  },
  {
    id: 2,
    date: '2025-08-09',
    timeStatus: 'Por definir',
    team1: {
      name: 'Equipo 3',
      logo: '/logosequipos/dota2.png',
    },
    team2: {
      name: 'Equipo 4',
      logo: '/logosequipos/dota2.png',
    },
    format: 'Bo3',
    stage: 'Fase de Grupos - Grupo A',
  },
  {
    id: 3,
    date: '2025-08-10',
    timeStatus: 'Por definir',
    team1: {
      name: 'Equipo 5',
      logo: '/logosequipos/dota2.png',
    },
    team2: {
      name: 'Equipo 6',
      logo: '/logosequipos/dota2.png',
    },
    format: 'Bo3',
    stage: 'Fase de Grupos - Grupo B',
  },
  {
    id: 4,
    date: '2025-08-10',
    timeStatus: 'Por definir',
    team1: {
      name: 'Equipo 7',
      logo: '/logosequipos/dota2.png',
    },
    team2: {
      name: 'Equipo 8',
      logo: '/logosequipos/dota2.png',
    },
    format: 'Bo3',
    stage: 'Fase de Grupos - Grupo B',
  },
];

// Agrupar partidos por fecha
const groupMatchesByDate = (matches) => {
  const grouped = {};
  matches.forEach(match => {
    if (!grouped[match.date]) {
      grouped[match.date] = [];
    }
    grouped[match.date].push(match);
  });
  return grouped;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long',
    year: 'numeric'
  });
};

const UpcomingMatches = () => {
  const [activeDate, setActiveDate] = useState(matchesData[0].date);
  const groupedMatches = groupMatchesByDate(matchesData);
  const dates = Object.keys(groupedMatches);
  
  return (
    <section className="py-20 bg-gradient-to-b from-lapaz-dark to-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <img 
          src="/images/dota-pattern.png" 
          alt="Dota 2 Pattern" 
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
            PRÓXIMOS PARTIDOS
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Los equipos definirán los horarios de sus enfrentamientos
          </p>
        </motion.div>
        
        {/* Selector de fechas */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {dates.map((date, index) => (
            <motion.button
              key={date}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`px-6 py-3 rounded-full ${activeDate === date ? 'bg-lapaz-pink text-white' : 'bg-lapaz-dark/80 text-gray-300 hover:bg-lapaz-dark'} transition-colors`}
              onClick={() => setActiveDate(date)}
            >
              {formatDate(date).split(',')[0]}
            </motion.button>
          ))}
        </div>
        
        {/* Partidos del día seleccionado */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl text-center font-medium text-white mb-8">
            {formatDate(activeDate)}
          </h3>
          
          <div className="space-y-6">
            {groupedMatches[activeDate].map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-lapaz-dark to-black/80 backdrop-blur-sm p-6 rounded-lg border border-gray-800 hover:border-lapaz-turquoise/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="text-lapaz-turquoise font-medium">
                      {match.timeStatus}
                    </div>
                    <div className="bg-lapaz-pink/20 text-white text-sm px-3 py-1 rounded">
                      {match.format}
                    </div>
                  </div>
                  <div className="text-gray-400 text-sm">
                    {match.stage}
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-4">
                  <div className="flex flex-col items-center md:flex-row md:items-center gap-4 flex-1 text-center md:text-left">
                    <div className="w-16 h-16">
                      <img src={match.team1.logo} alt={match.team1.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="text-white font-medium">{match.team1.name}</div>
                  </div>
                  
                  <div className="text-2xl font-display font-bold text-lapaz-gold">
                    VS
                  </div>
                  
                  <div className="flex flex-col items-center md:flex-row-reverse md:items-center gap-4 flex-1 text-center md:text-right">
                    <div className="w-16 h-16">
                      <img src={match.team2.logo} alt={match.team2.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="text-white font-medium">{match.team2.name}</div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <a 
                    href={`/envivo?match=${match.id}`}
                    className="inline-block bg-lapaz-dark/80 hover:bg-lapaz-dark border border-lapaz-gold/30 hover:border-lapaz-gold text-white text-sm font-medium px-4 py-2 rounded transition-colors"
                  >
                    Ver detalles
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <a 
                href="/calendario" 
                className="inline-block bg-gradient-to-r from-lapaz-dark to-lapaz-dark/80 border-2 border-lapaz-gold text-lapaz-gold hover:bg-lapaz-gold/10 font-bold py-3 px-8 rounded-md transition-colors"
              >
                VER CALENDARIO COMPLETO
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingMatches;
