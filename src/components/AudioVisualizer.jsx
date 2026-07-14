import React, { useEffect, useRef, useState } from 'react';

const AudioVisualizer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [audioContext, setAudioContext] = useState(null);
  const [analyser, setAnalyser] = useState(null);
  const [dataArray, setDataArray] = useState(null);
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const sourceRef = useRef(null);
  const animationIdRef = useRef(null);
  
  useEffect(() => {
    // Inicializar el audio
    if (!audioRef.current) {
      audioRef.current = new Audio('/musica/bolivia.mp3');
      audioRef.current.crossOrigin = 'anonymous';
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
    }
    
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);
  
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);
  
  const initAudioContext = async () => {
    if (!audioContext) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const analyserNode = ctx.createAnalyser();
      analyserNode.fftSize = 256;
      analyserNode.smoothingTimeConstant = 0.8;
      
      const source = ctx.createMediaElementSource(audioRef.current);
      source.connect(analyserNode);
      analyserNode.connect(ctx.destination);
      
      const bufferLength = analyserNode.frequencyBinCount;
      const data = new Uint8Array(bufferLength);
      
      setAudioContext(ctx);
      setAnalyser(analyserNode);
      setDataArray(data);
      sourceRef.current = source;
      
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    }
  };
  
  const togglePlay = async () => {
    if (!audioContext) {
      await initAudioContext();
    }
    
    if (isPlaying) {
      audioRef.current.pause();
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    } else {
      try {
        await audioRef.current.play();
        visualize();
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
    setIsPlaying(!isPlaying);
  };
  
  const visualize = () => {
    if (!analyser || !dataArray || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = window.innerWidth;
    const height = canvas.height = window.innerHeight;
    
    const draw = () => {
      animationIdRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      
      // Limpiar canvas con transparencia
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.fillRect(0, 0, width, height);
      
      // Configuración de la cuadrícula
      const cols = 50;
      const rows = 30;
      const cellWidth = width / cols;
      const cellHeight = height / rows;
      const padding = 2;
      
      // Colores vibrantes inspirados en La Paz
      const colors = [
        '#06b6d4', // turquesa
        '#ec4899', // rosa
        '#a855f7', // púrpura
        '#fbbf24', // dorado
        '#10b981', // verde
        '#3b82f6', // azul
        '#f97316', // naranja
        '#ef4444', // rojo
      ];
      
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = Math.floor((col / cols) * dataArray.length);
          const value = dataArray[index];
          const normalizedValue = value / 255 * 2;
          
          // Calcular la distancia desde el centro
          const centerX = cols / 2;
          const centerY = rows / 2;
          const distance = Math.sqrt(
            Math.pow(col - centerX, 2) + Math.pow(row - centerY, 2)
          );
          
          // Aplicar una onda basada en el audio y la distancia
          const wave = Math.sin(distance * 0.2 - animationIdRef.current * 0.002) * normalizedValue * 0.8;
          const intensity = normalizedValue * (1 - distance / (cols / 2)) + wave * 0.6;
          
          if (intensity > 0.1) {
            const colorIndex = Math.floor((normalizedValue * colors.length + distance * 0.1) % colors.length);
            const color = colors[colorIndex];
            
            // Aplicar transparencia basada en la intensidad
            ctx.globalAlpha = Math.min(intensity * 0.8, 0.9);
            ctx.fillStyle = color;
            
            // Dibujar el cuadro con bordes redondeados
            const x = col * cellWidth + padding;
            const y = row * cellHeight + padding;
            const w = cellWidth - padding * 2;
            const h = cellHeight - padding * 2;
            
            // Tamaño dinámico basado en el audio
            const scale = 0.5 + intensity * 0.8;
            const scaledW = w * scale;
            const scaledH = h * scale;
            const offsetX = (w - scaledW) / 2;
            const offsetY = (h - scaledH) / 2;
            
            ctx.beginPath();
            ctx.roundRect(x + offsetX, y + offsetY, scaledW, scaledH, 2);
            ctx.fill();
          }
        }
      }
      
      ctx.globalAlpha = 1;
    };
    
    draw();
  };
  
  return (
    <>
      {/* Canvas de visualización de fondo */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ 
          zIndex: -1,
          opacity: 0.4,
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Controles de audio */}
      <div className="fixed top-20 right-4 z-50 flex items-center gap-2 bg-black/50 backdrop-blur-md rounded-full px-4 py-2 border border-lapaz-turquoise/30">
        <button
          onClick={togglePlay}
          className="text-white hover:text-lapaz-turquoise transition-colors p-2"
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
        >
          {isPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 4.5v11a1 1 0 11-2 0v-11a1 1 0 012 0zm8 0v11a1 1 0 11-2 0v-11a1 1 0 012 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          )}
        </button>
        
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-lapaz-turquoise" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
          </svg>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 h-1 bg-lapaz-dark/50 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${volume * 100}%, rgba(0,0,0,0.3) ${volume * 100}%, rgba(0,0,0,0.3) 100%)`
            }}
          />
        </div>
        
        <span className="text-xs text-lapaz-turquoise ml-2">
          Bolivia - Himno Nacional
        </span>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          background: #06b6d4;
          border-radius: 50%;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: #06b6d4;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </>
  );
};

export default AudioVisualizer;
