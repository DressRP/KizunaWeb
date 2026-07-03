import { motion } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { 
  Globe2, Zap, Eye, BellRing, 
  LayoutDashboard, Building, BarChart3, 
  Heart, Wallet, History, Users2
} from 'lucide-react';

const benefits = [
  { icon: <Globe2 />, title: "Geolocalización inteligente" },
  { icon: <Zap />, title: "Reportes en tiempo real" },
  { icon: <Eye />, title: "Seguimiento del caso" },
  { icon: <BellRing />, title: "Alertas cercanas" },
  { icon: <LayoutDashboard />, title: "Panel administrativo" },
  { icon: <Building />, title: "Gestión de fundaciones" },
  { icon: <BarChart3 />, title: "Estadísticas" },
  { icon: <Heart />, title: "Adopciones" },
  { icon: <Wallet />, title: "Donaciones" },
  { icon: <History />, title: "Historial" },
  { icon: <Users2 />, title: "Mapa colaborativo" }
];

export const Benefits = () => {
  return (
    <section className="py-16 relative border-y border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.03),transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            El ecosistema de <span className="text-glow text-kizuna-cyan-400">bienestar animal</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <GlassCard className="px-6 py-4 flex items-center gap-3 hover:bg-white/5 transition-colors cursor-default border-white/10 hover:border-kizuna-cyan-500/30 group">
                <div className="text-kizuna-text-secondary group-hover:text-kizuna-cyan-400 transition-colors">
                  {benefit.icon}
                </div>
                <span className="text-sm font-medium text-white/90">{benefit.title}</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
