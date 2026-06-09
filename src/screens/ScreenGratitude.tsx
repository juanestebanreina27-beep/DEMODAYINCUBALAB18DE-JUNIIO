import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function ScreenGratitude() {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-gratitude" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F2F2F2 50%, #E6EDF5 100%)' }}>
      {/* Giant watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none" style={{ color: 'rgba(79, 48, 191, 0.02)' }}>
        GRACIAS
      </div>

      {/* Decorative glow */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full opacity-20 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,48,191,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 max-w-4xl w-full text-center">
        {/* Section badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-primary/10 border border-orange-primary/20 text-xs font-semibold text-orange-primary uppercase tracking-widest">
            <Heart size={12} className="animate-pulse text-orange-primary" />
            Palabras de Agradecimiento
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark mb-4 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Agradecimientos Especiales
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base lg:text-lg text-text-mid mb-8 max-w-2xl"
        >
          Agradecemos sinceramente al jurado calificador por su valiosa retroalimentación, a la Universidad El Bosque y su HUB de Emprendimiento por abrir estos espacios, y a cada uno de los equipos y mentores por su dedicación, talento y pasión por la innovación.
        </motion.p>

        {/* Stats/Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl mt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-strong rounded-2xl p-5 border border-white/60 shadow-md flex flex-col items-center"
          >
            <Sparkles size={24} className="text-orange-primary mb-2" />
            <h3 className="text-2xl font-bold text-text-dark">8</h3>
            <p className="text-xs text-text-mid/80">Equipos de Pitch</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-strong rounded-2xl p-5 border border-white/60 shadow-md flex flex-col items-center"
          >
            <Sparkles size={24} className="text-orange-primary mb-2" />
            <h3 className="text-2xl font-bold text-text-dark">3</h3>
            <p className="text-xs text-text-mid/80">Jurados Expertos</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-strong rounded-2xl p-5 border border-white/60 shadow-md flex flex-col items-center"
          >
            <Sparkles size={24} className="text-orange-primary mb-2" />
            <h3 className="text-2xl font-bold text-text-dark">100%</h3>
            <p className="text-xs text-text-mid/80">Compromiso y Esfuerzo</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
