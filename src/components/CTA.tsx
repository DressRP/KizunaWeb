import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

export const CTA = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-kizuna-cyan-500/10 blur-[100px] rounded-full max-w-4xl mx-auto" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-kizuna-cyan-500/30 shadow-[0_0_50px_rgba(0,229,255,0.1)]"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-kizuna-bg-2 via-kizuna-cyan-900/20 to-kizuna-bg-2 opacity-80" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
              Cada reporte puede <br/>
              <span className="text-glow text-kizuna-cyan-400">salvar una vida.</span>
            </h2>
            <p className="text-lg text-kizuna-text-secondary max-w-2xl mx-auto mb-10">
              Sé parte de la primera red de inteligencia geolocalizada para el rescate animal. Empecemos a cambiar el mundo, un reporte a la vez.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" glow className="text-base px-8 py-4 h-auto">
                Únete a KIZUNA <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="secondary" size="lg" className="text-base px-8 py-4 h-auto">
                Soy una fundación
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
