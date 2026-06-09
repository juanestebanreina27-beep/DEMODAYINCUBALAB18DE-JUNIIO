import { motion } from 'framer-motion';
import { Award, Mail, ExternalLink, Calendar } from 'lucide-react';

export default function ScreenClosing() {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-closing" style={{ background: 'linear-gradient(135deg, #110E59 0%, #010B40 100%)' }}>
      {/* Giant watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none" style={{ color: 'rgba(255, 255, 255, 0.015)' }}>
        CIERRE
      </div>

      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-15 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,48,191,0.35) 0%, transparent 70%)' }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full opacity-15 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,31,140,0.3) 0%, transparent 70%)', animationDelay: '2s' }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 max-w-4xl w-full text-center text-white">
        {/* Section badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-orange-primary uppercase tracking-widest">
            <Calendar size={12} />
            Fin del Evento
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ¡Muchas Gracias!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base lg:text-lg text-slate-300 mb-8 max-w-xl"
        >
          Damos por finalizado este Demo Day. Ha sido un honor presenciar el talento y la innovación de la Universidad El Bosque.
        </motion.p>

        {/* Final Info Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass-dark rounded-2xl p-6 md:p-8 max-w-lg w-full flex flex-col gap-4 border border-white/5 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-primary via-orange-mid to-orange-intense" />
          
          <h3 className="text-xl font-bold text-white mb-2">
            HUB de Emprendimiento e Innovación
          </h3>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-2">
            Seguimos impulsando tus ideas y conectándote con el ecosistema. Si quieres saber más de nuestros programas o contactarnos:
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold text-orange-primary mt-2">
            <a href="mailto:emprendimiento@unbosque.edu.co" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} /> emprendimiento@unbosque.edu.co
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a href="https://www.unbosque.edu.co" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <ExternalLink size={14} /> unbosque.edu.co <span className="text-[10px] text-slate-500">(Hub IEX)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
