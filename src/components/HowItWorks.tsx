import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { MapPin, Navigation, Building2, HeartHandshake, Activity } from 'lucide-react';
import { useState } from 'react';

const steps = [
  {
    icon: <MapPin className="w-8 h-8 text-rose-400" />,
    title: "Reporta",
    desc: "Sube una foto y la ubicación exacta del animal en peligro.",
    details: "El sistema captura automáticamente las coordenadas GPS y te permite categorizar la situación (Urgencia, Maltrato, Abandono) para priorizar la respuesta.",
    color: "bg-rose-400",
    shadow: "shadow-[0_0_30px_rgba(251,113,133,0.3)]"
  },
  {
    icon: <Navigation className="w-8 h-8 text-fuchsia-400" />,
    title: "Geolocalización",
    desc: "El sistema mapea el caso y busca la ayuda más cercana disponible.",
    details: "Nuestros algoritmos calculan el radio de acción óptimo, alertando inmediatamente a los rescatistas y fundaciones verificadas más cercanas al incidente en tiempo real.",
    color: "bg-fuchsia-400",
    shadow: "shadow-[0_0_30px_rgba(232,121,249,0.3)]"
  },
  {
    icon: <Building2 className="w-8 h-8 text-teal-400" />,
    title: "Asignación",
    desc: "Una fundación o rescatista voluntario acepta el caso y confirma su desplazamiento.",
    details: "Evitamos la duplicación de esfuerzos. Una vez aceptado, el caso cambia de estado en el mapa y se coordina la logística (transporte y recursos médicos) de forma centralizada.",
    color: "bg-teal-400",
    shadow: "shadow-[0_0_30px_rgba(45,212,191,0.3)]"
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-blue-400" />,
    title: "Rescate",
    desc: "Seguimiento hasta que el animal está a salvo y recibe atención.",
    details: "El usuario que reportó puede ver el progreso del rescate y recibir notificaciones cuando el animal ya se encuentra en un lugar seguro y bajo cuidado veterinario.",
    color: "bg-blue-400",
    shadow: "shadow-[0_0_30px_rgba(96,165,250,0.3)]"
  }
];

export const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-[#121212] to-[#1a1a1a] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 uppercase tracking-widest mb-6"
          >
            <Activity className="w-4 h-4 text-kizuna-cyan-400" />
            Flujo de Rescate
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight"
          >
            Inteligencia conectada para <span className="text-transparent bg-clip-text bg-gradient-to-r from-kizuna-cyan-400 to-blue-500">salvar vidas</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Un ecosistema optimizado que reduce el tiempo de respuesta ante emergencias animales, integrando tecnología GPS y colaboración comunitaria en tiempo real.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          
          {/* Interactive Stepper (Left) */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`relative p-5 md:p-6 rounded-3xl cursor-pointer transition-all duration-500 border ${
                    isActive 
                      ? `bg-white/10 border-white/20 shadow-xl ${step.shadow} scale-[1.02]` 
                      : 'bg-black/20 border-white/5 hover:bg-white/5 hover:border-white/10 scale-100'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-500 shadow-inner ${
                      isActive ? 'bg-black/40 border border-white/10' : 'bg-black/20'
                    }`}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`text-xl font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400'}`}>
                          {step.title}
                        </h3>
                        <span className={`text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full ${isActive ? step.color + ' text-black' : 'bg-white/10 text-gray-500'}`}>
                          PASO {index + 1}
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed transition-all duration-300 ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Interactive Visualizer (Right) */}
          <div className="w-full lg:w-1/2 h-[450px] md:h-[550px]">
             <GlassCard className="h-full w-full p-8 flex flex-col items-center justify-center relative overflow-hidden bg-black/40 border-white/10">
                {/* Dynamic Background glow based on active step */}
                <div className={`absolute inset-0 opacity-10 blur-[100px] transition-colors duration-1000 ${steps[activeStep].color}`} />
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="relative z-10 flex flex-col items-center text-center max-w-sm"
                  >
                    <div className="relative mb-8">
                       {/* Animated ping effect behind icon */}
                       <div className={`absolute inset-0 rounded-full animate-ping opacity-40 ${steps[activeStep].color}`} style={{ animationDuration: '3s' }} />
                       <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center bg-black/60 backdrop-blur-md border border-white/20 shadow-2xl relative z-10`}>
                         <div className={`absolute inset-3 rounded-full border border-white/5`} />
                         <div className="transform scale-150">
                            {steps[activeStep].icon}
                         </div>
                       </div>
                    </div>
                    
                    <h4 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      {steps[activeStep].title}
                    </h4>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                      {steps[activeStep].details}
                    </p>
                    
                    {/* Pagination Dots */}
                    <div className="flex items-center justify-center gap-3">
                       {steps.map((_, i) => (
                         <div 
                           key={i} 
                           onClick={() => setActiveStep(i)}
                           className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 ${
                             i === activeStep ? `w-8 ${steps[i].color}` : 'w-2 bg-white/20 hover:bg-white/40'
                           }`}
                         />
                       ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
             </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
};

