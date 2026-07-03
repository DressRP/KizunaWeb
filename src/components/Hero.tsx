import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { MapPin, Navigation } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative flex items-center justify-center pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-kizuna-cyan-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-kizuna-cyan-700/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl mx-auto ml-0 mb-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-kizuna-cyan-600 uppercase tracking-widest mb-[3px]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-kizuna-cyan-600" />
            </span>
            Sistema Activo en Bogotá
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-[7px] text-white leading-[1.1]">
            Cada reporte puede <br className="hidden md:block" />
            <span className="text-gradient">cambiar una vida.</span>
          </h1>
          
          <p className="text-base md:text-lg text-kizuna-text-secondary mb-[91px] max-w-2xl mx-auto leading-relaxed">
            KIZUNA utiliza geolocalización inteligente para conectar ciudadanos, fundaciones y rescatistas en tiempo real, acelerando la atención de animales en situación de abandono, maltrato o emergencia.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
