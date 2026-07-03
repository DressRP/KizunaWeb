import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from './ui/GlassCard';
import { Button } from './ui/Button';
import { MapPin, Bell, ChevronLeft, ChevronRight, Camera, PawPrint, Heart, Wallet, Clock, Check } from 'lucide-react';

export const DashboardCards = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const totalCards = 6;

  const nextCard = () => setActiveIndex((prev) => (prev + 1) % totalCards);
  const prevCard = () => setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);

  const getCardState = (index: number) => {
    const diff = (index - activeIndex + totalCards) % totalCards;
    
    // Determine translation offset based on screen size
    const xOffset1 = isMobile ? '70%' : '65%';
    const xOffset2 = isMobile ? '100%' : '125%';
    const rotateAngle = isMobile ? 15 : 15;

    if (diff === 0) {
      // Active
      return {
        x: '0%',
        rotateY: 0,
        scale: isMobile ? 1.05 : 1.1,
        opacity: 1,
        zIndex: 50,
        filter: 'brightness(1)',
        boxShadow: isMobile 
          ? '0 20px 40px rgba(0, 0, 0, 0.6)' 
          : '0 30px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 212, 255, 0.2)',
        borderColor: 'rgba(0, 212, 255, 0.9)'
      };
    } else if (diff === 1) {
      // Next (Right side)
      return {
        x: xOffset1,
        rotateY: isMobile ? 0 : -rotateAngle,
        scale: isMobile ? 0.75 : 0.9,
        opacity: isMobile ? 0.6 : 0.9,
        zIndex: 20,
        filter: isMobile ? 'brightness(0.8)' : 'brightness(0.8)',
        boxShadow: isMobile ? 'none' : '0 10px 30px rgba(0,0,0,0.5)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        cursor: 'pointer' as any
      };
    } else if (diff === totalCards - 1) {
      // Prev (Left side)
      return {
        x: `-${xOffset1}`,
        rotateY: isMobile ? 0 : rotateAngle,
        scale: isMobile ? 0.75 : 0.9,
        opacity: isMobile ? 0.6 : 0.9,
        zIndex: 20,
        filter: isMobile ? 'brightness(0.8)' : 'brightness(0.8)',
        boxShadow: isMobile ? 'none' : '0 10px 30px rgba(0,0,0,0.5)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        cursor: 'pointer' as any
      };
    } else if (diff === 2) {
      // Next-Next (Right side outer)
      return {
        x: xOffset2,
        rotateY: isMobile ? 0 : -rotateAngle * 1.5,
        scale: isMobile ? 0.6 : 0.8,
        opacity: isMobile ? 0 : 0.6,
        zIndex: 10,
        filter: isMobile ? 'brightness(0.6)' : 'brightness(0.6)',
        boxShadow: 'none',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        cursor: isMobile ? 'default' : 'pointer' as any
      };
    } else if (diff === totalCards - 2) {
      // Prev-Prev (Left side outer)
      return {
        x: `-${xOffset2}`,
        rotateY: isMobile ? 0 : rotateAngle * 1.5,
        scale: isMobile ? 0.6 : 0.8,
        opacity: isMobile ? 0 : 0.6,
        zIndex: 10,
        filter: isMobile ? 'brightness(0.6)' : 'brightness(0.6)',
        boxShadow: 'none',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        cursor: isMobile ? 'default' : 'pointer' as any
      };
    } else {
      // Hidden
      return {
        x: '0%',
        rotateY: 0,
        scale: 0.5,
        opacity: 0,
        zIndex: 0,
        filter: 'brightness(0)',
        boxShadow: '0 0 0px rgba(0, 0, 0, 0)',
        cursor: 'default' as any
      };
    }
  };

  const cards = [
    {
      id: 0,
      content: (
        <GlassCard 
          className="h-full w-full p-6 flex flex-col justify-between group cursor-pointer" 
          onClick={() => {
            if (activeIndex === 0) navigate('/report');
            else setActiveIndex(0);
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#eb7f44]">Nuevo Caso</h3>
            <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center">
              <Camera className="w-4 h-4 text-kizuna-cyan-600" />
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-kizuna-cyan-600/50 flex items-center justify-center relative glow-cyan group-hover:scale-110 transition-transform duration-500">
               <PawPrint className="w-10 h-10 text-kizuna-cyan-600 opacity-50" />
               <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-kizuna-cyan-600 flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.8)]">
                 +
               </div>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-[#eb7f44] mb-1">Reportar Emergencia</p>
              <p className="text-xs text-kizuna-inactive">Sube una foto y la ubicación</p>
            </div>
          </div>
          <Button className="w-full mt-4">Iniciar Reporte</Button>
        </GlassCard>
      )
    },
    {
      id: 1,
      content: (
        <GlassCard 
          className="h-full w-full overflow-hidden relative border border-white/10 glow-cyan cursor-pointer group" 
          onClick={() => {
            if (activeIndex === 1) navigate('/map');
            else setActiveIndex(1);
          }}
        >
          <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 group-hover:bg-black transition-colors shadow-2xl">
            <p className="text-[12px] text-[#eb7f44] uppercase font-black tracking-widest mb-1">Explora el Mapa</p>
            <p className="text-sm font-bold flex items-center gap-2 text-white">
              <span className="text-kizuna-cyan-600 animate-pulse">●</span> Bogotá, D.C.
            </p>
          </div>
          
          <div className="absolute inset-0 bg-kizuna-bg-2 opacity-80 pointer-events-none group-hover:scale-105 transition-transform duration-1000">
            <div className="absolute top-[30%] left-[40%] map-dot"><div className="pulse absolute inset-0 rounded-full bg-kizuna-cyan-600"></div></div>
            <div className="absolute top-[50%] left-[60%] map-dot opacity-40"></div>
            <div className="absolute top-[70%] left-[30%] map-dot opacity-40"></div>
            <div className="absolute top-[20%] left-[20%] map-dot opacity-40"></div>
            
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100,50 Q150,150 50,300 T200,450" fill="none" stroke="#00D4FF" strokeWidth="1" />
              <path d="M400,20 Q450,220 350,420" fill="none" stroke="#00D4FF" strokeWidth="1" />
            </svg>
          </div>

          <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none">
            <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-4 border border-white/20 w-full shadow-2xl pointer-events-auto">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-10 h-10 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center border border-kizuna-cyan-600/30">
                   <MapPin className="w-5 h-5 text-kizuna-cyan-500" />
                 </div>
                 <div>
                   <p className="text-[10px] font-black text-kizuna-inactive uppercase tracking-wider">Alerta Cercana</p>
                   <p className="text-sm font-bold text-[#eb7f44] leading-none">Canino Herido</p>
                 </div>
               </div>
               <p className="text-xs text-white/70 mb-3 pl-12 font-medium">Chapinero • 150m</p>
               <Button className="w-full text-[11px] font-black uppercase tracking-widest py-3 h-auto bg-kizuna-cyan-600 text-black hover:bg-kizuna-cyan-500 shadow-[0_0_20px_rgba(0,212,255,0.3)] border-none">
                 Abrir Mapa Vivo
               </Button>
            </div>
          </div>
        </GlassCard>
      )
    },
    {
      id: 2,
      content: (
        <GlassCard 
          className="h-full w-full p-6 flex flex-col justify-between cursor-pointer group" 
          onClick={() => {
            if (activeIndex === 2) navigate('/adoptions');
            else setActiveIndex(2);
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#eb7f44]">Adopción</h3>
            <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center">
              <Heart className="w-4 h-4 text-kizuna-cyan-600" />
            </div>
          </div>
          <div className="flex-1 relative flex items-center justify-center">
             <div className="w-48 h-48 glass-panel rounded-2xl absolute transform -rotate-6 scale-90 border-white/5 opacity-50 group-hover:-rotate-12 transition-transform duration-500" />
             <div className="w-48 h-48 glass-panel rounded-2xl absolute transform rotate-6 scale-95 border-white/10 opacity-80 group-hover:rotate-12 transition-transform duration-500" />
             <div className="w-48 h-48 glass-panel rounded-2xl relative border-kizuna-cyan-600/30 overflow-hidden shadow-[0_0_20px_rgba(0,212,255,0.2)] group-hover:scale-105 transition-transform duration-500">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop')] bg-cover bg-center" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
               <div className="absolute bottom-0 left-0 right-0 p-3">
                 <p className="text-[#eb7f44] font-bold text-sm">Max, 2 años</p>
                 <p className="text-[10px] text-kizuna-cyan-300 flex items-center mt-1"><MapPin className="w-3 h-3 mr-1" /> Bogotá</p>
               </div>
             </div>
          </div>
          <Button variant="outline" className="w-full mt-4 group-hover:bg-white/10 transition-colors">Ver Animales</Button>
        </GlassCard>
      )
    },
    {
      id: 3,
      content: (
        <GlassCard 
          className="h-full w-full p-6 flex flex-col cursor-pointer group" 
          onClick={() => {
            if (activeIndex === 3) navigate('/community');
            else setActiveIndex(3);
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#eb7f44]">Notificaciones</h3>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <Bell className="w-4 h-4 text-kizuna-cyan-600" />
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative flex flex-col gap-4">
            <div className="space-y-3 pt-2">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3 group-hover:bg-white/10 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-lg">FA</div>
                <p className="text-xs leading-relaxed text-white pt-1"><span className="font-bold">Fundación Ángeles</span> aceptó un rescate en Chapinero.</p>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3 group-hover:bg-white/10 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-lg">CR</div>
                <p className="text-xs leading-relaxed text-white pt-1"><span className="font-bold">Carlos Ruiz</span> subió 3 fotografías de un reporte.</p>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3 opacity-60">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex-shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-lg">VS</div>
                <p className="text-xs leading-relaxed text-white pt-1"><span className="font-bold">Veterinaria Salud</span> finalizó una atención.</p>
              </div>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-4 group-hover:bg-white/10 transition-colors">Ver Feed Completo</Button>
        </GlassCard>
      )
    },
    {
      id: 4,
      content: (
        <GlassCard 
          className="h-full w-full p-6 flex flex-col justify-between cursor-pointer group" 
          onClick={() => {
            if (activeIndex === 4) navigate('/donations');
            else setActiveIndex(4);
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#eb7f44]">Donaciones</h3>
            <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-kizuna-cyan-600" />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-center mb-6 transform group-hover:scale-105 transition-transform duration-500">
              <p className="text-4xl font-black text-[#eb7f44] tracking-tighter mb-1">$2.5M</p>
              <p className="text-[10px] text-kizuna-cyan-600 font-bold uppercase tracking-widest">Recaudados este mes</p>
            </div>
            
            <div className="space-y-4">
              <div>
                 <div className="flex justify-between text-xs mb-2">
                   <span className="text-white font-bold">Clínica Móvil</span>
                   <span className="text-kizuna-cyan-400 font-bold">85%</span>
                 </div>
                 <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                   <div className="bg-kizuna-cyan-600 h-full w-[85%] shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
                 </div>
              </div>
              <div>
                 <div className="flex justify-between text-xs mb-2">
                   <span className="text-white font-bold">Alimento Refugios</span>
                   <span className="text-kizuna-cyan-400 font-bold">40%</span>
                 </div>
                 <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                   <div className="bg-kizuna-cyan-600 h-full w-[40%] shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
                 </div>
              </div>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-4 group-hover:bg-white/10 transition-colors">Aportar ahora</Button>
        </GlassCard>
      )
    },
    {
      id: 5,
      content: (
        <GlassCard 
          className="h-full w-full p-6 flex flex-col justify-between cursor-pointer group" 
          onClick={() => {
            if (activeIndex === 5) navigate('/tracking');
            else setActiveIndex(5);
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#eb7f44]">Seguimiento</h3>
            <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center">
              <Clock className="w-4 h-4 text-kizuna-cyan-600" />
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center gap-6 relative px-2">
            <div className="absolute left-[23px] top-2 bottom-6 w-px bg-white/10" />
            
            <div className="flex items-center gap-4 relative z-10 group-hover:translate-x-2 transition-transform duration-300">
              <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.5)] flex-shrink-0">
                <Check className="w-4 h-4 text-black" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#eb7f44]">Reporte Recibido</p>
                <p className="text-[10px] text-kizuna-inactive uppercase tracking-widest mt-0.5">10:42 AM</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 relative z-10 group-hover:translate-x-2 transition-transform duration-300 delay-75">
              <div className="w-8 h-8 rounded-full bg-kizuna-cyan-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.5)] flex-shrink-0">
                <Check className="w-4 h-4 text-black" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#eb7f44]">Fundación Asignada</p>
                <p className="text-[10px] text-kizuna-inactive uppercase tracking-widest mt-0.5">Ángeles • 10:45 AM</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 relative z-10 group-hover:translate-x-2 transition-transform duration-300 delay-150">
              <div className="w-8 h-8 rounded-full bg-kizuna-bg-2 border border-kizuna-cyan-600 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-kizuna-cyan-600 animate-ping" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#eb7f44]">En Camino</p>
                <p className="text-[10px] text-kizuna-inactive uppercase tracking-widest mt-0.5">Llegada est. 5 min</p>
              </div>
            </div>
          </div>
          
          <Button variant="outline" className="w-full mt-4 group-hover:bg-white/10 transition-colors">Ver Detalles del Caso</Button>
        </GlassCard>
      )
    }
  ];

  return (
    <section className="relative z-20 -mt-12 md:-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 overflow-hidden md:overflow-visible">
      <div 
        className="relative h-[440px] w-full flex items-center justify-center perspective-[1200px]" 
        style={{ perspective: '1200px' }}
      >
        {/* Navigation Arrows */}
        <button 
          onClick={prevCard}
          className="absolute left-0 md:-left-4 z-40 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:text-kizuna-cyan-600 transition-colors text-white shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button 
          onClick={nextCard}
          className="absolute right-0 md:-right-4 z-40 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:text-kizuna-cyan-600 transition-colors text-white shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            drag={isMobile ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.05}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80) {
                setActiveIndex((activeIndex - 1 + totalCards) % totalCards);
              } else if (info.offset.x < -80) {
                setActiveIndex((activeIndex + 1) % totalCards);
              }
            }}
            initial={false}
            animate={getCardState(index)}
            transition={{ type: "spring", stiffness: 120, damping: 30, mass: 1.2 }}
            onMouseEnter={() => !isMobile && setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className="absolute w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[380px] h-[500px] sm:h-[550px] rounded-3xl bg-[#0a0a0a] border border-white/20 shadow-2xl overflow-hidden touch-pan-y"
            style={{ 
              transformStyle: 'preserve-3d', 
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              willChange: 'transform, opacity',
              transition: 'border-color 0.8s ease-out' 
            }}
          >
            {card.content}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
