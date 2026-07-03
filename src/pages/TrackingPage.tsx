import { Button } from '../components/ui/Button';
import { ArrowLeft, Clock, Activity, MapPin, Heart, ArrowRight, CheckCircle, ShieldAlert, Star, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';
import { motion } from 'motion/react';

export const TrackingPage = () => {
  const navigate = useNavigate();

  const myTrackings = [
    {
      id: 1,
      title: 'Perrito herido en Cra 7',
      type: 'Rescate',
      status: 'En clínica veterinaria',
      progress: 2,
      steps: ['Reportado', 'Rescatado', 'Veterinaria', 'Hogar'],
      image: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&q=80&w=400',
      lastUpdate: 'Hace 2 horas',
      icon: <Activity className="w-5 h-5 text-kizuna-cyan-400" />
    },
    {
      id: 2,
      title: 'Adopción de Max',
      type: 'Adopción',
      status: 'Revisión de formulario',
      progress: 1,
      steps: ['Solicitud', 'Entrevista', 'Visita', 'Aprobado'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
      lastUpdate: 'Ayer',
      icon: <Heart className="w-5 h-5 text-purple-400" />
    }
  ];

  const nearCompletion = [
    {
      id: 3,
      title: 'Rescate Gatitos Suba',
      type: 'Rescate',
      status: 'Falta transporte solidario',
      progress: 90,
      image: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&q=80&w=400',
      action: 'Ofrecer Transporte',
      icon: <MapPin className="w-6 h-6 text-yellow-400" />,
      color: 'from-yellow-400',
      shadow: 'shadow-[0_0_30px_rgba(250,204,21,0.2)]'
    },
    {
      id: 4,
      title: 'Luna lista para hogar',
      type: 'Adopción',
      status: 'Falta apadrinar vacunas',
      progress: 85,
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
      action: 'Apadrinar',
      icon: <ShieldAlert className="w-6 h-6 text-green-400" />,
      color: 'from-green-400',
      shadow: 'shadow-[0_0_30_rgba(74,222,128,0.2)]'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex flex-col items-center px-4 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-40 left-10 w-64 h-64 bg-kizuna-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute top-28 left-6 z-20">
        <Button variant="secondary" className="glass-panel" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16 relative z-10"
      >
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-kizuna-cyan-500/20 rounded-full animate-ping opacity-75" />
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-kizuna-cyan-600/30 to-kizuna-cyan-400/10 border border-kizuna-cyan-500/30 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(0,212,255,0.2)]">
            <Clock className="w-10 h-10 text-kizuna-cyan-300" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 drop-shadow-lg">
          Mis <span className="text-transparent bg-clip-text bg-gradient-to-r from-kizuna-cyan-400 to-blue-400">Seguimientos</span>
        </h1>
        <p className="text-kizuna-text-secondary max-w-xl mx-auto text-lg">
          Tu impacto en tiempo real. Descubre cómo avanzan los casos y cómo puedes dar el empujón final.
        </p>
      </motion.div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 relative z-10">
        {/* Mis Seguimientos */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="p-2 bg-kizuna-cyan-500/20 rounded-xl border border-kizuna-cyan-500/30">
                <Activity className="w-6 h-6 text-kizuna-cyan-400" />
              </span>
              Casos Activos
            </h2>
          </div>

          <div className="space-y-6">
            {myTrackings.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <GlassCard className="p-5 overflow-hidden relative group cursor-pointer hover:border-kizuna-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]">
                  <div className="flex gap-5">
                    <div className="relative">
                      <img src={item.image} alt={item.title} className="w-28 h-28 rounded-2xl object-cover shadow-lg" />
                      <div className="absolute -bottom-3 -right-3 p-2 bg-kizuna-bg-1 rounded-full border border-white/10 shadow-xl">
                        {item.icon}
                      </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-center py-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-kizuna-cyan-400 mb-1 block">{item.type}</span>
                          <h3 className="font-bold text-white text-xl leading-tight">{item.title}</h3>
                        </div>
                        <span className="text-xs font-medium bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {item.lastUpdate}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 font-medium mb-4">{item.status}</p>
                      
                      {/* Stepper */}
                      <div className="relative w-full mt-auto">
                        <div className="absolute top-2.5 left-0 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-kizuna-cyan-500 to-blue-500 transition-all duration-1000"
                            style={{ width: `${(item.progress / (item.steps.length - 1)) * 100}%` }}
                          />
                        </div>
                        <div className="relative flex justify-between">
                          {item.steps.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2 relative z-10">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-[10px] font-bold transition-colors duration-500
                                ${idx <= item.progress 
                                  ? 'bg-kizuna-cyan-500 border-kizuna-cyan-400 text-kizuna-bg-1 shadow-[0_0_10px_rgba(0,212,255,0.5)]' 
                                  : 'bg-kizuna-bg-1 border-white/20 text-gray-500'}`}
                              >
                                {idx < item.progress ? <CheckCircle className="w-3 h-3" /> : idx + 1}
                              </div>
                              <span className={`text-[10px] font-medium hidden sm:block ${idx <= item.progress ? 'text-kizuna-cyan-300' : 'text-gray-500'}`}>
                                {step}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Casos por concluir */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="lg:col-span-5 space-y-6"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="p-2 bg-gradient-to-br from-green-400/20 to-emerald-600/20 rounded-xl border border-green-500/30">
                <Star className="w-6 h-6 text-green-400" />
              </span>
              Final Feliz a la Vista
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {nearCompletion.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <GlassCard className={`p-0 overflow-hidden relative group cursor-pointer ${item.shadow} transition-all duration-300 hover:-translate-y-1`}>
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${item.color} via-transparent to-transparent opacity-50`} />
                  
                  <div className="p-5 relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${item.color}/10 to-transparent border border-white/10`}>
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-white text-lg leading-tight">{item.title}</h3>
                          <p className="text-sm text-gray-300 mt-1">{item.status}</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10">
                        <img src={item.image} alt="Pet" className="w-full h-full object-cover" />
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400 font-medium">Progreso general</span>
                        <span className="text-white font-bold">{item.progress}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${item.color} to-transparent`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>

                    <Button variant="secondary" className="w-full group-hover:shadow-lg transition-all flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20">
                      {item.action} 
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          
          <GlassCard className="p-6 border-dashed border-2 border-white/10 flex flex-col items-center justify-center text-center mt-4">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
              <Phone className="w-5 h-5 text-gray-400" />
            </div>
            <h4 className="text-white font-bold mb-1">¿Tienes un caso urgente?</h4>
            <p className="text-sm text-gray-400 mb-4">La comunidad está lista para ayudar.</p>
            <Button variant="secondary" className="px-6 py-2 text-sm w-full sm:w-auto">
              Reportar Ahora
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};
