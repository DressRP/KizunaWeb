import { Button } from '../components/ui/Button';
import { ArrowLeft, Heart, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';

export const AdoptionsPage = () => {
  const navigate = useNavigate();

  const pets = [
    {
      id: 1,
      name: 'Luna',
      age: '2 años',
      location: 'Chapinero, Bogotá',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-2',
      badge: 'Urgente'
    },
    {
      id: 2,
      name: 'Max',
      age: '6 meses',
      location: 'Teusaquillo, Bogotá',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 3,
      name: 'Milo',
      age: '1 año',
      location: 'Usaquén, Bogotá',
      image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-2'
    },
    {
      id: 4,
      name: 'Bella',
      age: '3 años',
      location: 'Suba, Bogotá',
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 5,
      name: 'Rocky',
      age: '4 meses',
      location: 'Fontibón, Bogotá',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-1',
      badge: 'Destacado'
    },
    {
      id: 6,
      name: 'Simba',
      age: '1.5 años',
      location: 'Kennedy, Bogotá',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 7,
      name: 'Kira',
      age: '5 años',
      location: 'Bosa, Bogotá',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-2'
    },
    {
      id: 8,
      name: 'Toby',
      age: '2.5 años',
      location: 'Engativá, Bogotá',
      image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 9,
      name: 'Coco',
      age: '8 meses',
      location: 'Ciudad Bolívar, Bogotá',
      image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-2'
    },
    {
      id: 10,
      name: 'Lola',
      age: '4 años',
      location: 'Barrios Unidos, Bogotá',
      image: 'https://images.unsplash.com/photo-1501820488136-72669149e0d4?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 11,
      name: 'Zeus',
      age: '3 años',
      location: 'Tunjuelito, Bogotá',
      image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-1'
    },
    {
      id: 12,
      name: 'Mia',
      age: '2 meses',
      location: 'San Cristóbal, Bogotá',
      image: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1',
      badge: 'Reciente'
    },
    {
      id: 13,
      name: 'Bruno',
      age: '1 año',
      location: 'Usme, Bogotá',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-2'
    },
    {
      id: 14,
      name: 'Nala',
      age: '2 años',
      location: 'Santa Fe, Bogotá',
      image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 15,
      name: 'Thor',
      age: '5 meses',
      location: 'Los Mártires, Bogotá',
      image: 'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-2'
    },
    {
      id: 16,
      name: 'Nina',
      age: '6 años',
      location: 'Antonio Nariño, Bogotá',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 17,
      name: 'Romeo',
      age: '3 meses',
      location: 'Puente Aranda, Bogotá',
      image: 'https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-1',
      badge: 'Especial'
    },
    {
      id: 18,
      name: 'Sasha',
      age: '4 años',
      location: 'Candelaria, Bogotá',
      image: 'https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-1'
    },
    {
      id: 19,
      name: 'Odin',
      age: '1.5 años',
      location: 'Rafael Uribe Uribe, Bogotá',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-1 md:row-span-2'
    },
    {
      id: 20,
      name: 'Chloe',
      age: '2.5 años',
      location: 'Sumapaz, Bogotá',
      image: 'https://images.unsplash.com/photo-1582456677947-2eb103b46944?auto=format&fit=crop&q=80&w=800',
      size: 'md:col-span-2 md:row-span-1'
    }
  ];

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex flex-col items-center px-4">
      <div className="absolute top-28 left-6 z-20">
        <Button variant="secondary" className="glass-panel" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>
      </div>

      <div className="text-center mb-12 relative z-10 w-full">
        <div className="w-20 h-20 rounded-full bg-kizuna-cyan-600/20 mx-auto flex items-center justify-center mb-6">
          <Heart className="w-8 h-8 text-kizuna-cyan-400" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Adopta un <span className="text-kizuna-cyan-400">Compañero</span>
        </h1>
        <p className="text-kizuna-text-secondary max-w-lg mx-auto">
          Descubre a tu próximo mejor amigo. Estos animales están esperando una segunda oportunidad y una familia que los ame.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] gap-4 w-full max-w-7xl mx-auto">
        {pets.map((pet) => (
          <GlassCard 
            key={pet.id} 
            className={`relative overflow-hidden group cursor-pointer !p-0 ${pet.size}`}
          >
            {/* Background Image with Hover Effect */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-kizuna-bg-1/60 group-hover:bg-kizuna-bg-1/20 transition-colors duration-500 z-10" />
              <img 
                src={pet.image} 
                alt={pet.name} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07161B] via-[#07161B]/60 to-transparent z-10 opacity-90" />
            </div>

            {/* Badges */}
            {pet.badge && (
              <div className="absolute top-4 right-4 z-30">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-kizuna-cyan-500/20 text-kizuna-cyan-300 border border-kizuna-cyan-500/30 backdrop-blur-md">
                  {pet.badge}
                </span>
              </div>
            )}

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col justify-end p-6">
              <div className="flex justify-between items-end transform group-hover:-translate-y-2 transition-transform duration-500">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    {pet.name}
                  </h3>
                  <div className="flex flex-col gap-2">
                    <span className="flex items-center gap-1.5 text-sm text-gray-300">
                      <Clock className="w-4 h-4 text-kizuna-cyan-400" /> {pet.age}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-gray-300">
                      <MapPin className="w-4 h-4 text-kizuna-cyan-400" /> {pet.location}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-kizuna-cyan-500/10 border border-kizuna-cyan-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 backdrop-blur-md hover:bg-kizuna-cyan-500/30">
                  <Heart className="w-5 h-5 text-kizuna-cyan-400" />
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
