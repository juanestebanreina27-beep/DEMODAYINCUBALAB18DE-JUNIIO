import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, FileText, Award, UserCheck } from 'lucide-react';
import PitchConsole from './PitchConsole/PitchConsole';
import type { PitchProject } from '../data/content';

interface PitchScreenProps {
  project: PitchProject;
  screenIndex: number;
}

export default function PitchTemplate({ project, screenIndex }: PitchScreenProps) {
  const [activeTab, setActiveTab] = useState<'members' | 'pdf'>('members');

  return (
    <section
      className="screen-section flex items-center justify-center relative"
      id={`screen-pitch-${project.id}`}
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F2F2F2 50%, #FFFFFF 100%)' }}
    >
      {/* Giant watermark project name */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none px-8"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 10vw, 10rem)',
          lineHeight: 0.85,
          letterSpacing: '-0.03em',
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(26, 26, 26, 0.04)',
        }}
      >
        {project.name}
      </div>

      {/* Decorative glow orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(79,48,191,0.06) 0%, transparent 70%)',
          top: '15%',
          right: '10%',
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-56 h-56 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(45,31,140,0.05) 0%, transparent 70%)',
          bottom: '10%',
          left: '5%',
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Main content card */}
      <div className={`relative z-10 w-full mx-auto px-6 flex flex-col items-center gap-5 transition-all duration-500 ${
        activeTab === 'pdf' ? 'max-w-[96vw]' : 'max-w-6xl'
      }`}>
        {/* Project number badge */}
        <AnimatePresence>
          {activeTab !== 'pdf' && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.8 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-primary to-orange-mid text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-orange-primary/20">
                Proyecto {project.id}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Title */}
        <AnimatePresence>
          {activeTab !== 'pdf' && (
            <motion.h2
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-dark text-center tracking-tight leading-tight overflow-hidden"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.name}
            </motion.h2>
          )}
        </AnimatePresence>

        {/* Glass card with two columns: Team & Console */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`glass-strong rounded-3xl w-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center transition-all duration-500 ${
            activeTab === 'pdf' ? 'p-4 md:p-6 lg:p-8' : 'p-6 md:p-8 xl:p-10'
          }`}
        >
          {/* Left column: Team members / PDF presentation tabs */}
          <div className={`flex flex-col h-full justify-center transition-all duration-500 ${
            activeTab === 'pdf' ? 'md:col-span-10' : 'md:col-span-7'
          }`}>
            {/* Tabs for switching between Members and PDF */}
            {project.pdfPath && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-gray-200/50 pb-3">
                {activeTab === 'pdf' ? (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3"
                  >
                    <span className="px-2.5 py-1 rounded bg-orange-primary/10 text-orange-primary text-[10px] font-bold uppercase tracking-wider">
                      Proyecto {project.id}
                    </span>
                    <span className="text-base md:text-lg font-bold text-text-dark tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                      {project.name}
                    </span>
                  </motion.div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-orange-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-primary">
                      {project.tag || 'INTEGRANTES'}
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('members')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      activeTab === 'members'
                        ? 'bg-orange-primary/10 text-orange-primary shadow-sm'
                        : 'text-text-light hover:text-text-mid hover:bg-gray-100/50'
                    }`}
                  >
                    <Users size={14} />
                    Integrantes
                  </button>
                  <button
                    onClick={() => setActiveTab('pdf')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      activeTab === 'pdf'
                        ? 'bg-orange-primary/10 text-orange-primary shadow-sm'
                        : 'text-text-light hover:text-text-mid hover:bg-gray-100/50'
                    }`}
                  >
                    <FileText size={14} />
                    Presentación PDF
                  </button>
                </div>
              </div>
            )}

            {!project.pdfPath && (
              <div className="flex items-center gap-3 mb-4 border-b border-gray-200/50 pb-3">
                <Users size={20} className="text-orange-primary" />
                <span className="text-xs font-bold uppercase tracking-widest text-orange-primary">
                  {project.tag}
                </span>
              </div>
            )}

            {activeTab === 'members' ? (
              <div className="flex flex-col gap-4 max-h-[420px] md:max-h-[50vh] xl:max-h-[55vh] justify-start text-left pr-2 overflow-y-auto scrollbar-thin">
                {/* 1. Main Leader Profile (First) */}
                {project.members && project.members[0] && (
                  <div className="glass p-4 rounded-2xl border border-white/50 flex flex-col gap-3 shadow-inner bg-white/30 backdrop-blur-sm">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-orange-primary/10 border border-orange-primary/20 text-[9px] font-bold text-orange-primary uppercase tracking-wider self-start mb-1">
                      Responsable Principal
                    </span>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-primary/20 to-orange-mid/10 flex items-center justify-center text-sm font-black text-orange-primary shadow-inner border border-orange-primary/15 flex-shrink-0">
                        {project.members[0].name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm md:text-base font-bold text-text-dark leading-tight">
                          {project.members[0].name}
                        </span>
                        {project.members[0].role && (
                          <span className="text-[10px] md:text-xs font-semibold text-orange-primary/95 mt-0.5">
                            {project.members[0].role}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Expertise & Bio details */}
                    <div className="text-[10px] md:text-xs text-text-mid pl-12 flex flex-col gap-2 border-l-2 border-orange-primary/10 ml-5">
                      {project.members[0].expertise && (
                        <div>
                          <span className="font-bold text-orange-mid/80 text-[9px] uppercase tracking-wider block mb-0.5">
                            Campo de experticia
                          </span>
                          <p className="leading-relaxed text-text-mid/90">
                            {project.members[0].expertise}
                          </p>
                        </div>
                      )}
                      {project.members[0].bio && (
                        <div>
                          <span className="font-bold text-orange-mid/80 text-[9px] uppercase tracking-wider block mb-0.5">
                            Perfil Profesional
                          </span>
                          <p className="leading-relaxed text-text-mid/90">
                            {project.members[0].bio}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. Project Description block (Second) */}
                <div className="glass p-4 rounded-2xl border border-white/50 flex flex-col gap-3 shadow-inner bg-white/30 backdrop-blur-sm mt-1">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-orange-primary/10 border border-orange-primary/20 text-[9px] font-bold text-orange-primary uppercase tracking-wider mb-1 self-start">
                    Descripción del Emprendimiento
                  </span>
                  <p className="text-xs md:text-sm text-text-dark font-medium leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-[400px] md:h-[65vh] xl:h-[70vh] rounded-2xl overflow-hidden border border-gray-200/80 shadow-md bg-white transition-all duration-500"
              >
                <iframe
                  src={`${project.pdfPath}#toolbar=0&navpanes=0`}
                  className="w-full h-full border-0"
                  title={`Presentación de ${project.name}`}
                />
              </motion.div>
            )}
          </div>

          {/* Right column: PitchConsole */}
          <div className={`flex flex-col items-center md:items-end w-full h-full justify-between transition-all duration-500 ${
            activeTab === 'pdf' ? 'md:col-span-2' : 'md:col-span-5'
          }`}>
            <div className="w-full flex justify-end">
              <PitchConsole
                groupNumber={project.id}
                entradaAudio={project.audioEntrada}
                isCompact={activeTab === 'pdf'}
              />
            </div>
            
            {/* Project number decorative */}
            {activeTab !== 'pdf' && (
              <div className="mt-8 md:mt-auto w-full text-center md:text-right select-none pointer-events-none">
                <span
                  className="text-8xl lg:text-9xl font-bold opacity-[0.03] leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  0{project.id}
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
