import { motion } from 'framer-motion';
import { HeartPulse, Mic, User } from 'lucide-react';

export default function ScreenConference() {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-conference" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F2F2F2 50%, #E6EDF5 100%)' }}>
      {/* Giant watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none">
        SALUD
      </div>

      {/* Decorative glow */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full opacity-25 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,48,191,0.08) 0%, transparent 70%)' }}
      />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full opacity-20 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,31,140,0.1) 0%, transparent 70%)', animationDelay: '1.5s' }}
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
            <HeartPulse size={12} className="animate-pulse" />
            Conferencia Temática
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
          Conferencia Área de Salud
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base lg:text-lg text-text-mid mb-8 max-w-2xl"
        >
          Un espacio de inspiración y conocimiento enfocado en las últimas tendencias y oportunidades de innovación tecnológica dentro del sector salud y bienestar.
        </motion.p>

        {/* Speaker Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -5, transition: { duration: 0.3 } }}
          className="glass-strong rounded-2xl p-6 md:p-8 max-w-xl w-full flex flex-col md:flex-row items-center gap-6 text-left border border-white/60 shadow-lg relative overflow-hidden"
        >
          {/* Accent Border Accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-primary to-orange-mid" />

          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-orange-primary/10 to-orange-mid/10 border-2 border-white flex items-center justify-center shadow-inner flex-shrink-0">
            <User className="w-10 h-10 text-orange-primary" />
          </div>

          <div className="flex-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-primary/10 text-orange-primary uppercase tracking-wider mb-2">
              <Mic size={10} /> Conferencista Invitado
            </span>
            <h3 className="text-xl font-bold text-text-dark mb-1">
              Innovación y Futuro de la Salud
            </h3>
            <p className="text-xs md:text-sm text-text-mid leading-relaxed">
              Perspectivas sobre cómo la ciencia, el diseño y la tecnología médica se unen para transformar el cuidado del paciente y la gestión en el ámbito de la salud contemporánea.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
