import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  const videoRef = useRef(null);

  // Fecha del torneo (ajustada para el torneo boliviano)
  const tournamentDate = new Date('2025-08-09T14:00:00-04:00'); // Hora de La Paz - Sábado 9 de agosto

  useEffect(() => {
    // Contador de tiempo
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = tournamentDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    // Configuración del video de YouTube como fondo
    // Nota: Para una implementación completa, necesitarías el archivo MP4 en tu carpeta public
    // Por ahora usamos un iframe de YouTube con autoplay
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video de fondo */}
      <div className="absolute inset-0 z-0">
        {/* Overlay para oscurecer el video y mejorar la legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-lapaz-dark/90 via-lapaz-dark/70 to-lapaz-dark/90 z-10"></div>
        
        {/* Video de YouTube como fondo */}
        <div className="w-full h-full overflow-hidden">
          <iframe 
            className="w-full h-full scale-150 object-cover"
            src="https://www.youtube.com/embed/vAwGugKLRn4?autoplay=1&mute=1&controls=0&loop=1&playlist=vAwGugKLRn4&showinfo=0&rel=0&disablekb=1&modestbranding=1&iv_load_policy=3"
            title="Dota 2 Background Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
      
      {/* Contenido principal */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        {/* Logo y título principal */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          {/* Logo de La Paz */}
          <div className="flex items-center justify-center mb-6">
            <img src="/logosequipos/alcaldia.png" alt="GAMLP" className="w-20 h-20 md:w-24 md:h-24 mr-4 animate-float" />
            <img src="/logosequipos/dota2.png" alt="Dota 2" className="w-20 h-20 md:w-24 md:h-24 ml-4 animate-float" style={{animationDelay: '0.5s'}} />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-lapaz-gold via-amber-300 to-lapaz-gold">
            CHUKUTA GAMER
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-lapaz-turquoise mb-6">
            TORNEO OFICIAL DE DOTA 2
          </h2>
          <h3 className="text-xl text-lapaz-gold mb-8">
            Gobierno Autónomo Municipal de La Paz
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            El chukuta gamer vuelve en su 5 version de Dota 2 organizado por la alcaldia de la paz  
            52 equipos bolivianos competirán 
            por la gloria en la ciudad maravilla. <span className="text-lapaz-pink">¡La cultura gamer de La Paz se une al espíritu competitivo de Dota 2!</span>
          </p>
        </motion.div>
        

        
        {/* Cuenta regresiva */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold bg-gradient-bolivia bg-clip-text text-transparent mb-8">
            SÁBADO 9 DE AGOSTO - 14:00 HRS
          </h3>
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
            {Object.entries(timeLeft).map(([unit, value], index) => {
              const colors = ['lapaz-gold', 'lapaz-turquoise', 'lapaz-pink', 'lapaz-purple'];
              const color = colors[index];
              
              return (
                <div key={unit} className={`bg-gradient-to-b from-${color}/20 to-lapaz-primary/20 backdrop-blur-md rounded-lg p-4 border border-${color}/30 hover:border-${color} transition-all duration-300 hover:scale-105`}>
                  <div className={`text-3xl md:text-4xl font-bold text-${color} mb-2 animate-pulse`}>{value}</div>
                  <div className="text-sm text-gray-300 uppercase font-semibold">
                    {unit === 'days' ? 'Días' : 
                     unit === 'hours' ? 'Horas' : 
                     unit === 'minutes' ? 'Min' : 'Seg'}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
        
        {/* Botones de acción */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/equipos"
            className="bg-gradient-bolivia hover:bg-gradient-bolivia hover:scale-105 text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl border-2 border-lapaz-gold/50 hover:border-lapaz-gold bg-300% animate-gradient"
          >
            🏆 Ver Equipos Bolivianos
          </a>
          <a
            href="/calendario"
            className="bg-transparent border-2 border-lapaz-turquoise text-lapaz-turquoise hover:bg-lapaz-turquoise hover:text-black font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
          >
            📅 Ver Calendario
          </a>
          <a
            href="/envivo"
            className="bg-gradient-to-r from-lapaz-pink to-lapaz-purple hover:from-lapaz-purple hover:to-lapaz-pink text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-pulse"
          >
            🔴 Transmisión En Vivo
          </a>
        </motion.div>
      </div>
      
      {/* Decoración */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 2, 0, -2, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="absolute bottom-10 left-10 w-32 h-32 opacity-20 z-0"
      >
        <img src="/images/dota-logo.png" alt="Dota 2 Logo" className="w-full h-full" />
      </motion.div>
    </section>
  );
};

export default Hero;
