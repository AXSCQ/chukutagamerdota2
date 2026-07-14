# 🎵 Audio Visualizer - Guía de Migración

> **Sistema de detección de audio con animaciones reactivas para cualquier proyecto web**

## 📋 Tabla de Contenidos

- [🚀 Instalación Rápida](#instalación-rápida)
- [📁 Estructura de Archivos](#estructura-de-archivos)
- [💻 Código Fuente](#código-fuente)
- [🎯 Implementación](#implementación)
- [🎨 Personalización](#personalización)
- [🐛 Debug y Solución de Problemas](#debug-y-solución-de-problemas)
- [🔧 Configuración Avanzada](#configuración-avanzada)

---

## 🚀 Instalación Rápida

### Opción 1: Sin dependencias (Recomendada)
```bash
# Solo copiar el archivo JavaScript - No requiere npm install
wget -O js/SimpleAudioDetector.js [URL_DEL_ARCHIVO]
```

### Opción 2: Con WaveSurfer.js (UI completa)
```bash
npm install wavesurfer.js
# Luego copiar MultiTrackAudioVisualizer.astro
```

---

## 📁 Estructura de Archivos

```
tu-proyecto/
├── js/
│   └── SimpleAudioDetector.js     # ⭐ Archivo principal
├── audio/                         # 🎵 Archivos de música
│   └── demo.mp3                  # Audio principal
└── index.html                    # 🌐 Tu página web
```

---

## 💻 Código Fuente

### SimpleAudioDetector.js (Copiar completo)

```javascript
/**
 * 🎵 Detector de Audio Simplificado
 * Solo la funcionalidad core de análisis FFT y animaciones
 */
class SimpleAudioDetector {
    constructor() {
        this.isPlaying = false;
        this.audioContext = null;
        this.analyser = null;
        this.dataArray = null;
        this.source = null;
        this.rafId = null;
        this.audio = null;
        this.panels = [];
    }

    // Debug condicional - solo en desarrollo
    debug = {
        log: (message, ...args) => {
            if (typeof import !== 'undefined' && import.meta?.env?.DEV) {
                console.log(message, ...args);
            }
        },
        warn: (message, ...args) => {
            if (typeof import !== 'undefined' && import.meta?.env?.DEV) {
                console.warn(message, ...args);
            }
        },
        error: (message, ...args) => {
            console.error(message, ...args); // Siempre visible
        }
    };

    async init(audioPath = '/audio/demo.mp3') {
        // Crear elemento de audio
        this.audio = new Audio(audioPath);
        this.audio.crossOrigin = 'anonymous';
        
        // Encontrar paneles para animar
        this.findPanels();
        
        // Setup de controles
        this.setupPlayButton();
        
        this.debug.log('🎵 Simple Audio Detector inicializado');
    }

    findPanels() {
        this.panels = [];
        
        // Buscar elementos con data-track
        const trackElements = document.querySelectorAll('[data-track]');
        trackElements.forEach(element => {
            const track = element.getAttribute('data-track');
            this.panels.push({
                element: element,
                track: track
            });
            this.debug.log(`📍 Panel encontrado: ${track}`, element);
        });

        // Fallback: buscar por clases
        if (this.panels.length === 0) {
            const fallbackSelectors = [
                '.audio-reactive',
                '.music-panel', 
                '.visualizer-target'
            ];
            
            fallbackSelectors.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    this.panels.push({
                        element: element,
                        track: 'general'
                    });
                });
            });
        }
        
        this.debug.log(`🎯 Total paneles: ${this.panels.length}`);
    }

    setupPlayButton() {
        // Buscar botón de play existente o crear uno simple
        let playButton = document.getElementById('audio-play-btn');
        
        if (!playButton) {
            playButton = document.createElement('button');
            playButton.id = 'audio-play-btn';
            playButton.innerHTML = '▶️ Play Audio';
            playButton.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 1000;
                padding: 10px 20px;
                background: #0ea5e9;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-family: Arial, sans-serif;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                transition: all 0.2s ease;
            `;
            
            // Hover effect
            playButton.addEventListener('mouseenter', () => {
                playButton.style.transform = 'scale(1.05)';
                playButton.style.background = '#0284c7';
            });
            
            playButton.addEventListener('mouseleave', () => {
                playButton.style.transform = 'scale(1)';
                playButton.style.background = '#0ea5e9';
            });
            
            document.body.appendChild(playButton);
        }
        
        playButton.addEventListener('click', () => this.togglePlay());
    }

    async togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            await this.play();
        }
    }

    async play() {
        try {
            if (!this.audioContext) {
                await this.createAudioContext();
            }
            
            await this.audio.play();
            this.isPlaying = true;
            this.startVisualization();
            
            this.updatePlayButton('⏸️ Pause');
            this.debug.log('🎵 Reproducción iniciada');
            
        } catch (error) {
            this.debug.error('❌ Error reproduciendo:', error);
        }
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.stopVisualization();
        this.updatePlayButton('▶️ Play Audio');
        this.debug.log('⏸️ Reproducción pausada');
    }

    updatePlayButton(text) {
        const playButton = document.getElementById('audio-play-btn');
        if (playButton) {
            playButton.innerHTML = text;
        }
    }

    async createAudioContext() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
        
        this.source = this.audioContext.createMediaElementSource(this.audio);
        this.analyser = this.audioContext.createAnalyser();
        
        this.analyser.fftSize = 512;
        this.analyser.smoothingTimeConstant = 0.8;
        
        this.source.connect(this.analyser);
        this.analyser.connect(this.audioContext.destination);
        
        this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        
        this.debug.log('🔊 Audio Context creado');
    }

    startVisualization() {
        if (this.rafId) return;
        
        const analyze = () => {
            if (!this.isPlaying) return;
            
            this.analyser.getByteFrequencyData(this.dataArray);
            
            // Calcular intensidades por rango de frecuencia
            const bass = this.getFrequencyRange(0, 60) * 15;      // Frecuencias bajas
            const mids = this.getFrequencyRange(60, 170) * 12;    // Frecuencias medias  
            const highs = this.getFrequencyRange(170, 255) * 10;  // Frecuencias altas
            const total = (bass + mids + highs) / 3;
            
            // Aplicar efectos a paneles
            this.panels.forEach(panel => {
                this.applyEffect(panel, {
                    bass: bass / 255,
                    mids: mids / 255, 
                    highs: highs / 255,
                    total: total / 255
                });
            });
            
            this.rafId = requestAnimationFrame(analyze);
        };
        
        analyze();
    }

    getFrequencyRange(start, end) {
        let sum = 0;
        for (let i = start; i < Math.min(end, this.dataArray.length); i++) {
            sum += this.dataArray[i];
        }
        return sum / (end - start);
    }

    applyEffect(panel, intensities) {
        const { element, track } = panel;
        const intensity = intensities.total;
        
        // Efectos base aplicables a cualquier elemento
        if (intensity > 0.1) {
            // Escala sutil
            const scale = 1 + (intensity * 0.05);
            element.style.transform = `scale(${scale})`;
            
            // Opacidad dinámica
            const opacity = 0.7 + (intensity * 0.3);
            element.style.opacity = opacity;
            
            // Sombra de color según track
            const colors = {
                bass: `0 0 ${20 + intensity * 30}px rgba(255, 0, 255, ${intensity})`,
                drums: `0 0 ${20 + intensity * 30}px rgba(255, 50, 50, ${intensity})`,
                vocals: `0 0 ${20 + intensity * 30}px rgba(0, 150, 255, ${intensity})`,
                other: `0 0 ${20 + intensity * 30}px rgba(50, 255, 50, ${intensity})`,
                general: `0 0 ${20 + intensity * 30}px rgba(0, 255, 255, ${intensity})`
            };
            
            element.style.boxShadow = colors[track] || colors.general;
            
            // Efectos específicos por track
            switch(track) {
                case 'bass':
                    // Vibración para bass
                    const vibration = Math.sin(Date.now() / 100) * intensity * 2;
                    element.style.transform += ` translateY(${vibration}px)`;
                    break;
                    
                case 'drums':
                    // Pulso para drums  
                    const pulse = 1 + (Math.sin(Date.now() / 50) * intensity * 0.1);
                    element.style.transform = `scale(${pulse})`;
                    break;
                    
                case 'vocals':
                    // Glow para vocals
                    element.style.filter = `brightness(${1 + intensity * 0.5})`;
                    break;
                    
                case 'other':
                    // Rotación sutil para other
                    const rotation = Math.sin(Date.now() / 200) * intensity * 5;
                    element.style.transform += ` rotate(${rotation}deg)`;
                    break;
            }
        } else {
            // Volver al estado normal
            element.style.transform = 'scale(1)';
            element.style.opacity = '1';
            element.style.boxShadow = 'none';
            element.style.filter = 'none';
        }
    }

    stopVisualization() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        
        // Resetear estilos de todos los paneles
        this.panels.forEach(panel => {
            panel.element.style.transform = 'scale(1)';
            panel.element.style.opacity = '1';
            panel.element.style.boxShadow = 'none';
            panel.element.style.filter = 'none';
        });
    }
}

// Auto-inicialización
document.addEventListener('DOMContentLoaded', () => {
    const detector = new SimpleAudioDetector();
    detector.init('/audio/demo.mp3');  // Cambia la ruta según tu proyecto
    
    // Hacer disponible globalmente para debugging
    window.audioDetector = detector;
});

export default SimpleAudioDetector;
```

---

## 🎯 Implementación

### 1. HTML Básico

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mi Web con Audio Visualizer</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #111;
            color: white;
            margin: 0;
            padding: 20px;
        }
        
        .audio-reactive {
            padding: 20px;
            margin: 20px;
            background: #333;
            border-radius: 10px;
            transition: all 0.1s ease;
        }
        
        /* Estilos específicos por track */
        [data-track="bass"] {
            background: linear-gradient(45deg, #2a0845, #4c1d95);
        }
        
        [data-track="drums"] {
            background: linear-gradient(45deg, #7c2d12, #dc2626);
        }
        
        [data-track="vocals"] {
            background: linear-gradient(45deg, #1e40af, #3b82f6);
        }
        
        [data-track="other"] {
            background: linear-gradient(45deg, #166534, #22c55e);
        }
    </style>
</head>
<body>
    <h1>🎵 Audio Visualizer Demo</h1>
    
    <!-- Elementos que reaccionarán al audio -->
    <div data-track="bass" class="audio-reactive">
        <h2>🎸 BASS Section</h2>
        <p>Este elemento reacciona a las frecuencias graves</p>
    </div>
    
    <div data-track="drums" class="audio-reactive">
        <h2>🥁 DRUMS Section</h2>
        <p>Este elemento reacciona a los beats y percusión</p>
    </div>
    
    <div data-track="vocals" class="audio-reactive">
        <h2>🎤 VOCALS Section</h2>
        <p>Este elemento reacciona a las voces</p>
    </div>
    
    <div data-track="other" class="audio-reactive">
        <h2>🎹 OTHER Section</h2>
        <p>Este elemento reacciona a otros instrumentos</p>
    </div>
    
    <!-- El script se auto-generará el botón de play -->
    <script src="js/SimpleAudioDetector.js"></script>
</body>
</html>
```

### 2. Estructura de Carpetas

```
mi-proyecto/
├── index.html
├── js/
│   └── SimpleAudioDetector.js
└── audio/
    └── demo.mp3              # ⚠️ IMPORTANTE: Incluir archivo de audio
```

---

## 🎨 Personalización

### Cambiar Efectos Visuales

Modifica el método `applyEffect()` en `SimpleAudioDetector.js`:

```javascript
applyEffect(panel, intensities) {
    const { element, track } = panel;
    const intensity = intensities.total;
    
    // 🎨 TUS EFECTOS PERSONALIZADOS AQUÍ
    if (intensity > 0.1) {
        // Ejemplo: Cambiar color de fondo
        const hue = (intensity * 360) + Date.now() / 50;
        element.style.backgroundColor = `hsl(${hue % 360}, 70%, 50%)`;
        
        // Ejemplo: Animación de borde
        element.style.borderWidth = `${intensity * 10}px`;
        element.style.borderStyle = 'solid';
        element.style.borderColor = 'cyan';
        
        // Ejemplo: Transformación compleja
        const rotate = intensity * 10;
        const scale = 1 + intensity * 0.2;
        element.style.transform = `rotate(${rotate}deg) scale(${scale})`;
    }
}
```

### Configurar Sensibilidad

```javascript
// En el método startVisualization(), ajusta estos valores:
const bass = this.getFrequencyRange(0, 60) * 20;     // ⬆️ Más sensible
const mids = this.getFrequencyRange(60, 170) * 8;     // ⬇️ Menos sensible
const highs = this.getFrequencyRange(170, 255) * 15;  // 🎯 Balance
```

### Cambiar Ruta del Audio

```javascript
// En la inicialización:
detector.init('/mi-carpeta/mi-musica.mp3');
```

---

## 🐛 Debug y Solución de Problemas

### Problemas Comunes

#### 1. "No se reproduce el audio"
```javascript
// Verificar en consola del navegador:
console.log(window.audioDetector.audio.readyState);
console.log(window.audioDetector.audio.error);

// Solución: Verificar ruta del archivo
// Probar con: detector.init('./audio/demo.mp3');
```

#### 2. "No se encuentran elementos"
```javascript
// Debug en consola:
console.log(window.audioDetector.panels);

// Solución: Agregar data-track a tus elementos
<div data-track="bass">Mi elemento</div>
```

#### 3. "Efectos muy sutiles"
```javascript
// Aumentar sensibilidad en el método startVisualization():
const bass = this.getFrequencyRange(0, 60) * 25;  // Era 15
```

### Logs de Debug

Los logs solo aparecen en **desarrollo**. Para forzar logs en producción:

```javascript
// Cambiar esta línea en debug:
log: (message, ...args) => {
    console.log(message, ...args); // Siempre mostrar
}
```

---

## 🔧 Configuración Avanzada

### Multi-Track (Diferentes audios por track)

```javascript
// Modificar init() para múltiples archivos:
async init(audioFiles = {
    bass: '/audio/bass.mp3',
    drums: '/audio/drums.mp3',
    vocals: '/audio/vocals.mp3',
    other: '/audio/other.mp3'
}) {
    // Implementar lógica multi-track aquí
}
```

### Integración con Frameworks

#### React
```jsx
import SimpleAudioDetector from './js/SimpleAudioDetector.js';

function MyComponent() {
    useEffect(() => {
        const detector = new SimpleAudioDetector();
        detector.init('/audio/demo.mp3');
    }, []);
    
    return (
        <div data-track="bass">
            Elemento reactivo en React
        </div>
    );
}
```

#### Vue
```vue
<template>
  <div data-track="drums">
    Elemento reactivo en Vue
  </div>
</template>

<script>
import SimpleAudioDetector from './js/SimpleAudioDetector.js';

export default {
  mounted() {
    const detector = new SimpleAudioDetector();
    detector.init('/audio/demo.mp3');
  }
}
</script>
```

---

## 📝 Checklist de Implementación

- [ ] ✅ Copiar `SimpleAudioDetector.js` 
- [ ] ✅ Agregar archivo de audio en `/audio/demo.mp3`
- [ ] ✅ Incluir script en HTML
- [ ] ✅ Agregar `data-track` a elementos que quieres animar
- [ ] ✅ Probar en navegador (debe aparecer botón de play)
- [ ] ✅ Verificar animaciones al reproducir audio
- [ ] ✅ Ajustar sensibilidad si es necesario

---

## 🚀 Ejemplo Funcional Completo

**Descarga y renombra este archivo como `audio-visualizer-demo.html`:**

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Audio Visualizer - Demo Funcional</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: radial-gradient(circle at center, #0f0f23 0%, #000 100%);
            color: white;
            min-height: 100vh;
            padding: 20px;
        }
        
        h1 {
            text-align: center;
            font-size: 3rem;
            margin-bottom: 2rem;
            background: linear-gradient(45deg, #ff006e, #00f5ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        
        .container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .audio-reactive {
            padding: 2rem;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 20px;
            border: 2px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            transition: all 0.1s ease;
            text-align: center;
        }
        
        [data-track="bass"] {
            background: linear-gradient(135deg, rgba(255, 0, 255, 0.2), rgba(128, 0, 128, 0.2));
            border-color: #ff00ff;
        }
        
        [data-track="drums"] {
            background: linear-gradient(135deg, rgba(255, 50, 50, 0.2), rgba(200, 0, 0, 0.2));
            border-color: #ff3333;
        }
        
        [data-track="vocals"] {
            background: linear-gradient(135deg, rgba(0, 150, 255, 0.2), rgba(0, 100, 200, 0.2));
            border-color: #0096ff;
        }
        
        [data-track="other"] {
            background: linear-gradient(135deg, rgba(50, 255, 50, 0.2), rgba(0, 200, 0, 0.2));
            border-color: #32ff32;
        }
        
        .icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            display: block;
        }
        
        h2 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }
        
        p {
            opacity: 0.8;
            line-height: 1.6;
        }
        
        .instructions {
            text-align: center;
            margin: 3rem 0;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
    </style>
</head>
<body>
    <h1>🎵 Audio Visualizer</h1>
    
    <div class="instructions">
        <h2>📖 Instrucciones</h2>
        <p>1. Agrega un archivo de audio en <code>/audio/demo.mp3</code></p>
        <p>2. Haz clic en el botón "Play Audio" que aparece abajo a la derecha</p>
        <p>3. ¡Observa cómo los elementos reaccionan al sonido!</p>
    </div>
    
    <div class="container">
        <div data-track="bass" class="audio-reactive">
            <span class="icon">🎸</span>
            <h2>BASS</h2>
            <p>Frecuencias graves que hacen vibrar el alma. Este elemento reacciona a los sonidos profundos del bajo con vibraciones sutiles.</p>
        </div>
        
        <div data-track="drums" class="audio-reactive">
            <span class="icon">🥁</span>
            <h2>DRUMS</h2>
            <p>El corazón rítmico de la música. Pulsa y se escala con cada golpe de batería, creando un efecto visual dinámico.</p>
        </div>
        
        <div data-track="vocals" class="audio-reactive">
            <span class="icon">🎤</span>
            <h2>VOCALS</h2>
            <p>La voz humana en toda su expresión. Brilla y cambia de intensidad siguiendo las líneas melódicas principales.</p>
        </div>
        
        <div data-track="other" class="audio-reactive">
            <span class="icon">🎹</span>
            <h2>OTHER</h2>
            <p>Instrumentos adicionales y efectos. Rota suavemente y cambia de brillo con los elementos musicales secundarios.</p>
        </div>
    </div>

    <!-- Incluir el detector de audio -->
    <script>
        // Aquí pegarías el contenido completo de SimpleAudioDetector.js
        // O usar: <script src="js/SimpleAudioDetector.js"></script>
    </script>
</body>
</html>
```

---

**🎯 ¡Con esta guía, cualquier desarrollador puede integrar el sistema de audio visualizer en menos de 10 minutos!**

**📞 Contacto y Soporte:**
- Para dudas técnicas, revisar la sección Debug
- Para efectos personalizados, modificar el método `applyEffect()`
- Para múltiples tracks, considerar la implementación avanzada

---

*Guía creada por el equipo de desarrollo del Audio Visualizer System*
