import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { JURORS, Juror } from '../data/content';
import { Award, User } from 'lucide-react';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface JurorCardProps {
  juror: Juror;
  index: number;
  onSelectJuror: (juror: Juror) => void;
}

function JurorCard({ juror, index, onSelectJuror }: JurorCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      onClick={() => onSelectJuror(juror)}
      className="glass-strong rounded-xl p-4 md:p-5 xl:p-6 flex flex-col items-center text-center animate-float-slow group cursor-pointer h-full"
      style={{ animationDelay: `${index * 0.8}s` }}
    >
      {/* Photo placeholder */}
      <div className="w-16 h-16 md:w-20 md:h-20 xl:w-24 xl:h-24 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-2 xl:mb-3 overflow-hidden border-2 border-white/60 shadow-md group-hover:shadow-lg group-hover:border-orange-primary/30 transition-all duration-500">
        {hasError ? (
          <div className="flex flex-col items-center justify-center w-full h-full text-gray-400">
            <User size={32} />
          </div>
        ) : (
          <img
            src={juror.image}
            alt={juror.name}
            className="w-full h-full"
            style={{
              objectFit: juror.objectFit || 'cover',
              objectPosition: juror.objectPosition || 'center',
            }}
            onError={() => setHasError(true)}
          />
        )}
      </div>

      {/* Name */}
      <h3 className="text-base md:text-lg xl:text-xl font-bold text-text-dark mb-0.5 tracking-tight">
        {juror.name}
      </h3>

      {/* Focus (with vertical alignment container) */}
      <div className="min-h-[50px] md:min-h-[64px] xl:min-h-[72px] flex items-center justify-center mb-1.5 xl:mb-2">
        <p className="text-xs md:text-sm xl:text-base font-semibold text-orange-primary leading-snug">
          {juror.focus}
        </p>
      </div>

      {/* Divider */}
      <div className="w-8 h-0.5 rounded-full bg-gradient-to-r from-orange-primary/30 to-transparent mb-1.5 xl:mb-2" />

      {/* Experience (Complete Info) */}
      <div className="text-[10px] md:text-xs xl:text-sm text-text-mid leading-relaxed space-y-2 text-center">
        {juror.experience.split('\n\n').map((paragraph, pIdx) => (
          <p key={pIdx}>{paragraph}</p>
        ))}
      </div>
    </motion.div>
  );
}

interface ScreenJuryProps {
  onSelectJuror: (juror: Juror) => void;
}

export default function ScreenJury({ onSelectJuror }: ScreenJuryProps) {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-jury" style={{ background: 'linear-gradient(180deg, #F2F2F2 0%, #FFFFFF 50%, #F2F2F2 100%)' }}>
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none">
        JURADOS
      </div>

      {/* Glow orbs */}
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full opacity-20 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,48,191,0.15) 0%, transparent 70%)' }} />

      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-7xl 2xl:max-w-[1400px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-1"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-orange text-[10px] font-semibold text-orange-primary uppercase tracking-widest">
            <Award size={10} />
            Panel de Expertos
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark mb-4 tracking-tight text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Jurados
        </motion.h2>

        {/* Cards grid */}
        <div className={`grid grid-cols-1 gap-3 xl:gap-5 w-full ${JURORS.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-3'}`}>
          {JURORS.map((juror, index) => (
            <JurorCard
              key={index}
              juror={juror}
              index={index}
              onSelectJuror={onSelectJuror}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
