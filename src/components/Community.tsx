import { motion } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { Heart, MessageCircle } from 'lucide-react';

const stories = [
  {
    name: "Ana & Max",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800&auto=format&fit=crop",
    text: "Encontramos a Max gracias a una alerta de KIZUNA. Estaba asustado bajo la lluvia, pero hoy duerme en su nueva cama. ¡Gracias a la comunidad!",
    likes: 342,
    comments: 12
  },
  {
    name: "Fundación Peluditos",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fund",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop",
    text: "Hoy logramos 5 rescates exitosos usando el mapa interactivo. El tiempo de respuesta bajó de 2 horas a 15 minutos. Tecnología que salva vidas.",
    likes: 891,
    comments: 45
  },
  {
    name: "Carlos (Veterinario)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
    image: "https://images.unsplash.com/photo-1527362950785-f487a7c1fe48?q=80&w=800&auto=format&fit=crop",
    text: "Poder ver el historial médico de los animales rescatados antes de que lleguen a la clínica nos permite prepararnos mejor. Excelente herramienta.",
    likes: 512,
    comments: 8
  }
];

export const Community = () => {
  return (
    <section id="community" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Historias que <span className="text-glow text-kizuna-cyan-400">inspiran</span>
          </h2>
          <p className="text-kizuna-text-secondary max-w-2xl mx-auto">
            Únete a miles de personas que ya están haciendo la diferencia en la vida de los animales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="overflow-hidden h-full flex flex-col group glass-panel-hover">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-kizuna-bg-2/20 mix-blend-overlay z-10" />
                  <img 
                    src={story.image} 
                    alt="Story" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden">
                      <img src={story.avatar} alt={story.name} />
                    </div>
                    <span className="font-medium text-white">{story.name}</span>
                  </div>
                  
                  <p className="text-kizuna-text-secondary text-sm leading-relaxed mb-6 flex-1">
                    "{story.text}"
                  </p>
                  
                  <div className="flex items-center gap-4 text-kizuna-text-secondary text-sm pt-4 border-t border-white/5">
                    <button className="flex items-center gap-1.5 hover:text-kizuna-cyan-400 transition-colors">
                      <Heart className="w-4 h-4" /> {story.likes}
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <MessageCircle className="w-4 h-4" /> {story.comments}
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
