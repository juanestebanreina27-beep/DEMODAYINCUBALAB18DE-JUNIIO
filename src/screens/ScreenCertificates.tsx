import { motion } from 'framer-motion';
import { Award, FileText } from 'lucide-react';

export default function ScreenCertificates() {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-certificates" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F2F2F2 50%, #E6EDF5 100%)' }}>
      {/* Giant watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none" style={{ color: 'rgba(79, 48, 191, 0.02)' }}>
        RECONOCIMIENTOS
      </div>

      {/* Decorative glow */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-20 animate-breathe pointer-events-none"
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
            <Award size={12} className="animate-spin-slow text-orange-primary" />
            Reconocimientos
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
          Entrega de Certificados
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base lg:text-lg text-text-mid mb-8 max-w-2xl"
        >
          Momento de honrar el esfuerzo, dedicación y el espíritu emprendedor. Hacemos entrega oficial de los certificados de participación a todos los equipos que completaron con éxito esta edición del Demo Day.
        </motion.p>

        {/* Certificate Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          className="glass-strong rounded-2xl p-6 md:p-8 max-w-md w-full flex flex-col items-center gap-4 border border-white/60 shadow-lg relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-primary to-orange-mid" />
          
          <FileText size={48} className="text-orange-primary" />
          
          <div>
            <h3 className="text-xl font-bold text-text-dark mb-2">
              Certificado de Participación y Mérito
            </h3>
            <p className="text-xs md:text-sm text-text-mid/80">
              Otorgado a cada uno de los emprendedores por su destacada contribución, visión innovadora y exitosa presentación en la ronda de pitches ante el jurado calificador.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
