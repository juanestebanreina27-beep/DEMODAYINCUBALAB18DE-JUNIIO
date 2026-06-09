import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useSpring, useTransform, useMotionValue, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Moon, Sun, X, Award } from 'lucide-react';
import { ambientAudio } from './hooks/useAudioController';

// Screens
import ScreenWelcome from './screens/ScreenWelcome';
import ScreenAgenda from './screens/ScreenAgenda';
import ScreenHubTeam from './screens/ScreenHubTeam';
import ScreenConference from './screens/ScreenConference';
import ScreenJury from './screens/ScreenJury';
import ScreenRules from './screens/ScreenRules';
import ScreenBreak from './screens/ScreenBreak';
import ScreenGratitude from './screens/ScreenGratitude';
import ScreenCertificates from './screens/ScreenCertificates';
import ScreenWinner from './screens/ScreenWinner';
import ScreenClosing from './screens/ScreenClosing';

// Template & Data
import PitchTemplate from './components/PitchTemplate';
import { PROJECTS, Juror } from './data/content';

const SCREEN_TITLES = [
  'Bienvenida',
  'Agenda',
  'Presentación HUB Emprendimiento',
  'Conferencia Área de Salud',
  'Presentación Equipo de Jurados',
  'Reglas y Criterios',
  'Pitch: Insulinapro',
  'Pitch: Vitalys',
  'Pitch: Cliniwise',
  'Pitch: Colombia Biomedical',
  'Break',
  'Pitch: Gooduty',
  'Pitch: Kumpels',
  'Pitch: Universo Fractal',
  'Pitch: Stratia By Hidra Tech',
  'Palabras de Agradecimiento',
  'Entrega de Certificados',
  'Proyecto Ganador',
  'Cierre'
];
const TOTAL_SCREENS = SCREEN_TITLES.length;
const SCROLL_SENSITIVITY = 1.2;

export default function App() {
  const [scrollLocked, setScrollLocked] = useState(true);
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isAmbientMuted, setIsAmbientMuted] = useState(false);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedJuror, setSelectedJuror] = useState<Juror | null>(null);
  const [modalImageError, setModalImageError] = useState(false);

  useEffect(() => {
    setModalImageError(false);
  }, [selectedJuror]);

  // Motion values for smooth horizontal scrolling
  const scrollProgress = useMotionValue(0);
  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.8,
  });

  // Transform progress (0 to 1) into translateX
  const translateX = useTransform(
    smoothProgress,
    [0, 1],
    ['0vw', `-${(TOTAL_SCREENS - 1) * 100}vw`]
  );

  // Handle wheel events
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (scrollLocked) return;
      e.preventDefault();

      const delta = e.deltaY || e.deltaX;
      const normalizedDelta = delta * SCROLL_SENSITIVITY;
      const maxScroll = (TOTAL_SCREENS - 1) * window.innerWidth;
      const scrollAmount = normalizedDelta / maxScroll;

      scrollProgress.set(
        Math.max(0, Math.min(1, scrollProgress.get() + scrollAmount))
      );

      // Update current screen index for progress indicator
      const newScreen = Math.round(scrollProgress.get() * (TOTAL_SCREENS - 1));
      setCurrentScreen(newScreen);
    },
    [scrollLocked, scrollProgress]
  );

  // Touch support
  const touchStartRef = useRef(0);
  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (scrollLocked) return;
      e.preventDefault();

      const touchDelta = touchStartRef.current - e.touches[0].clientX;
      touchStartRef.current = e.touches[0].clientX;

      const maxScroll = (TOTAL_SCREENS - 1) * window.innerWidth;
      const scrollAmount = (touchDelta * 2) / maxScroll;

      scrollProgress.set(
        Math.max(0, Math.min(1, scrollProgress.get() + scrollAmount))
      );

      const newScreen = Math.round(scrollProgress.get() * (TOTAL_SCREENS - 1));
      setCurrentScreen(newScreen);
    },
    [scrollLocked, scrollProgress]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (scrollLocked) return;

      const step = 1 / (TOTAL_SCREENS - 1);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const newVal = Math.min(1, scrollProgress.get() + step);
        scrollProgress.set(newVal);
        setCurrentScreen(Math.round(newVal * (TOTAL_SCREENS - 1)));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const newVal = Math.max(0, scrollProgress.get() - step);
        scrollProgress.set(newVal);
        setCurrentScreen(Math.round(newVal * (TOTAL_SCREENS - 1)));
      }
    },
    [scrollLocked, scrollProgress]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleWheel, handleTouchStart, handleTouchMove, handleKeyDown]);

  const handleUnlockScroll = useCallback(() => {
    setScrollLocked(false);
    // Start ambient music when the user starts the experience
    if (!ambientAudio.isMutedByUser) {
      ambientAudio.play();
    }

    // Smoothly scroll to the next slide (Screen 1: Agenda) automatically for a premium start flow
    setTimeout(() => {
      const step = 1 / (TOTAL_SCREENS - 1);
      scrollProgress.set(step);
      setCurrentScreen(1);
    }, 100);
  }, [scrollProgress, setCurrentScreen]);

  return (
    <div ref={containerRef} className={`w-screen h-screen overflow-hidden relative transition-colors duration-700 ${isCinemaMode ? 'cinema-mode bg-slate-900' : 'bg-bg-snow'}`}>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-100/50">
        <motion.div
          className="h-full rounded-r-full"
          style={{
            background: 'linear-gradient(90deg, #F28C0F, #F27507, #F25D07)',
            scaleX: smoothProgress,
            transformOrigin: 'left',
          }}
        />
      </div>

      {/* Floating Controls */}
      {!scrollLocked && (
        <div className="fixed bottom-6 left-6 z-50 flex gap-3">
          {/* Ambient Audio Toggle */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            onClick={() => {
              ambientAudio.toggleMute();
              setIsAmbientMuted(ambientAudio.isMutedByUser);
            }}
            className="p-3 rounded-full glass-strong text-text-mid hover:text-orange-primary hover:scale-110 transition-all shadow-lg flex items-center justify-center"
            title={isAmbientMuted ? "Activar música ambiente" : "Silenciar música ambiente"}
          >
            {isAmbientMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </motion.button>

          {/* Cinema Mode Toggle */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            onClick={() => setIsCinemaMode(!isCinemaMode)}
            className="p-3 rounded-full glass-strong text-text-mid hover:text-orange-primary hover:scale-110 transition-all shadow-lg flex items-center justify-center"
            title={isCinemaMode ? "Desactivar Modo Cine" : "Activar Modo Cine"}
          >
            {isCinemaMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
        </div>
      )}

      {/* Screen indicator dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        {Array.from({ length: TOTAL_SCREENS }).map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (scrollLocked) return;
              const val = i / (TOTAL_SCREENS - 1);
              scrollProgress.set(val);
              setCurrentScreen(i);
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentScreen === i
                ? 'bg-orange-primary scale-125 shadow-md shadow-orange-primary/30'
                : 'bg-gray-300/50 hover:bg-gray-400/70'
            }`}
            title={SCREEN_TITLES[i] || `Pantalla ${i + 1}`}
          />
        ))}
      </div>

      {/* Horizontal scroll container */}
      <motion.div
        className="flex h-full"
        style={{ x: translateX }}
      >
        {/* Screen 1: Welcome */}
        <ScreenWelcome onUnlockScroll={handleUnlockScroll} />

        {/* Screen 2: Agenda */}
        <ScreenAgenda />

        {/* Screen 3: HUB Entrepreneurship Team */}
        <ScreenHubTeam />

        {/* Screen 4: Conferencia Área de Salud */}
        <ScreenConference />

        {/* Screen 5: Jury */}
        <ScreenJury onSelectJuror={setSelectedJuror} />

        {/* Screen 6: Rules & Criteria */}
        <ScreenRules />

        {/* Screens 7 to 10: Pitch Ronda 1 */}
        {PROJECTS.slice(0, 4).map((project, i) => (
          <PitchTemplate key={project.id} project={project} screenIndex={i + 6} />
        ))}

        {/* Screen 11: Break */}
        <ScreenBreak />

        {/* Screens 12 to 14: Pitch Ronda 2 */}
        {PROJECTS.slice(4).map((project, i) => (
          <PitchTemplate key={project.id} project={project} screenIndex={i + 11} />
        ))}

        {/* Screen 15: Palabras de Agradecimiento */}
        <ScreenGratitude />

        {/* Screen 16: Entrega de Certificados */}
        <ScreenCertificates />

        {/* Screen 17: Winner */}
        <ScreenWinner />

        {/* Screen 18: Cierre */}
        <ScreenClosing />
      </motion.div>

      {/* Juror Detail Modal */}
      <AnimatePresence>
        {selectedJuror && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md"
            onClick={() => setSelectedJuror(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="glass-strong rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 md:p-10 flex flex-col md:flex-row gap-8 relative border border-white/60 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedJuror(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-orange-primary/10 hover:text-orange-primary text-text-mid transition-all z-10"
              >
                <X size={20} />
              </button>

              {/* Left Column: Image */}
              <div className="flex-1 min-w-[240px] flex flex-col items-center justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                  {modalImageError ? (
                    <div className="flex flex-col items-center justify-center w-full h-full text-gray-400">
                      <Award size={64} className="text-orange-primary" />
                    </div>
                  ) : (
                    <img
                      src={selectedJuror.image}
                      alt={selectedJuror.name}
                      className="w-full h-full object-cover"
                      onError={() => setModalImageError(true)}
                    />
                  )}
                </div>
              </div>

              {/* Right Column: Profile details */}
              <div className="flex-[1.5] flex flex-col justify-center text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-primary/10 border border-orange-primary/20 text-xs font-semibold text-orange-primary uppercase tracking-widest mb-3 self-start">
                  <Award size={12} />
                  Perfil del Jurado
                </span>
                
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-text-dark mb-1 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  {selectedJuror.name}
                </h3>
                
                <p className="text-sm md:text-base font-semibold text-orange-primary mb-4">
                  {selectedJuror.fullTitle || selectedJuror.focus}
                </p>
                
                <div className="w-16 h-1 rounded-full bg-gradient-to-r from-orange-primary to-orange-mid mb-6" />
                
                <div className="text-xs md:text-sm text-text-mid leading-relaxed space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                  {(selectedJuror.detailedBio || selectedJuror.experience).split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
