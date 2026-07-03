import { motion } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { Button } from './ui/Button';
import { Heart, Zap, Shield, Sparkles } from 'lucide-react';

const donationOptions = [
  {
    id: 'bronze',
    title: 'Apoyo Básico',
    price: '$20.000',
    icon: <Heart className="w-6 h-6 text-rose-400" />,
    features: ['Alimento por 1 semana', 'Desparasitación básica', 'Kit de higiene'],
    color: 'border-rose-400/20 hover:border-rose-400/50',
    bg: 'bg-rose-400/5'
  },
  {
    id: 'silver',
    title: 'Cuidado Vital',
    price: '$50.000',
    icon: <Zap className="w-6 h-6 text-kizuna-cyan-400" />,
    features: ['Atención veterinaria inicial', 'Vacunas completas', 'Alimento por 1 mes'],
    color: 'border-kizuna-cyan-400/20 hover:border-kizuna-cyan-400/50',
    bg: 'bg-kizuna-cyan-400/5',
    popular: true
  },
  {
    id: 'gold',
    title: 'Rescate Total',
    price: '$150.000',
    icon: <Shield className="w-6 h-6 text-purple-400" />,
    features: ['Cirugía de emergencia', 'Post-operatorio completo', 'Hospedaje temporal'],
    color: 'border-purple-400/20 hover:border-purple-400/50',
    bg: 'bg-purple-400/5'
  }
];

export const DonationCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {donationOptions.map((option, i) => (
        <motion.div
          key={option.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="relative"
        >
          {option.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-kizuna-cyan-600 to-blue-500 text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
              <Sparkles className="w-3 h-3" /> Más efectivo
            </div>
          )}
          <GlassCard className={`p-8 h-full flex flex-col transition-all duration-500 border ${option.color} ${option.bg}`}>
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-2xl bg-black/40 flex items-center justify-center border border-white/5">
                {option.icon}
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-kizuna-text-secondary uppercase tracking-widest mb-1">{option.title}</p>
                <p className="text-3xl font-black text-white">{option.price}</p>
              </div>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {option.features.map((feature, j) => (
                <li key={j} className="text-sm text-gray-400 flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <Button glow={option.popular} variant={option.popular ? 'default' : 'outline'} className="w-full">
              Donar {option.price}
            </Button>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
};
