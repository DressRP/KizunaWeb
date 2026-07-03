import { motion } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { LayoutDashboard, Users, Heart, Settings, Activity, Calendar } from 'lucide-react';

export const DashboardPreview = () => {
  return (
    <section id="rescues" className="py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-kizuna-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Centro de <span className="text-glow text-kizuna-cyan-400">Control</span>
          </h2>
          <p className="text-kizuna-text-secondary max-w-2xl mx-auto">
            Herramientas avanzadas para fundaciones y administradores. Gestiona casos, voluntarios y recursos desde un solo lugar.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative mx-auto max-w-5xl">
            {/* Window Chrome */}
            <GlassCard className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
              <div className="h-12 bg-kizuna-bg-3/80 border-b border-white/5 flex items-center px-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
              </div>
              
              <div className="flex h-[600px]">
                {/* Sidebar */}
                <div className="w-64 border-r border-white/5 p-6 flex flex-col gap-2">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-kizuna-cyan-500/10 text-kizuna-cyan-400 font-medium">
                    <LayoutDashboard className="w-5 h-5" /> Dashboard
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-kizuna-text-secondary hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                    <Activity className="w-5 h-5" /> Casos Activos
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-kizuna-text-secondary hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                    <Users className="w-5 h-5" /> Voluntarios
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-kizuna-text-secondary hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                    <Heart className="w-5 h-5" /> Adopciones
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-kizuna-text-secondary hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                    <Calendar className="w-5 h-5" /> Calendario
                  </div>
                  <div className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-kizuna-text-secondary hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                    <Settings className="w-5 h-5" /> Configuración
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-8 overflow-hidden flex flex-col gap-6">
                  {/* Top Stats Row */}
                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                      <div className="text-kizuna-text-secondary text-sm mb-2">Nuevos Reportes Hoy</div>
                      <div className="text-3xl font-bold text-white">24</div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                      <div className="text-kizuna-text-secondary text-sm mb-2">Rescates en curso</div>
                      <div className="text-3xl font-bold text-white">8</div>
                    </div>
                    <div className="bg-kizuna-cyan-500/10 rounded-2xl p-6 border border-kizuna-cyan-500/20">
                      <div className="text-kizuna-cyan-100 text-sm mb-2">Tasa de respuesta</div>
                      <div className="text-3xl font-bold text-kizuna-cyan-400">92%</div>
                    </div>
                  </div>

                  {/* Main Charts Area */}
                  <div className="flex-1 grid grid-cols-3 gap-6">
                    <div className="col-span-2 bg-white/5 rounded-2xl border border-white/5 p-6 flex flex-col">
                      <div className="text-white font-medium mb-4">Actividad Semanal</div>
                      <div className="flex-1 border-b border-l border-white/10 relative">
                        {/* Fake bars */}
                        <div className="absolute bottom-0 left-[10%] w-[10%] h-[40%] bg-kizuna-cyan-500/40 rounded-t-sm" />
                        <div className="absolute bottom-0 left-[30%] w-[10%] h-[70%] bg-kizuna-cyan-500/40 rounded-t-sm" />
                        <div className="absolute bottom-0 left-[50%] w-[10%] h-[50%] bg-kizuna-cyan-500/40 rounded-t-sm" />
                        <div className="absolute bottom-0 left-[70%] w-[10%] h-[90%] bg-kizuna-cyan-400 rounded-t-sm shadow-[0_0_15px_rgba(0,229,255,0.5)]" />
                      </div>
                    </div>
                    
                    <div className="col-span-1 bg-white/5 rounded-2xl border border-white/5 p-6">
                      <div className="text-white font-medium mb-4">Últimos Casos</div>
                      <div className="space-y-4">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-white/10" />
                            <div className="flex-1">
                              <div className="h-3 w-24 bg-white/20 rounded mb-1" />
                              <div className="h-2 w-16 bg-white/10 rounded" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
