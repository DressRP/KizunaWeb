import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Bell, AlertTriangle, CheckCircle, MapPin, Heart, Star, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';

export const CommunityPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'alert',
      title: '¡Alerta cerca a tu ubicación!',
      message: 'Se ha reportado un perrito herido a 2 cuadras de distancia (Cra 7 con 45).',
      time: 'Hace 5 min',
      icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
      color: 'bg-yellow-400/10 border-yellow-400/20 hover:border-yellow-400/40'
    },
    {
      id: 2,
      type: 'success',
      title: 'Rescate Aceptado',
      message: 'La Fundación Ángeles aceptó un rescate cerca a tu ubicación.',
      time: 'Hace 15 min',
      icon: <CheckCircle className="w-6 h-6 text-green-400" />,
      color: 'bg-green-400/10 border-green-400/20 hover:border-green-400/40'
    },
    {
      id: 3,
      type: 'info',
      title: 'Jornada de Vacunación',
      message: 'Mañana habrá jornada de vacunación gratuita en el Parque de los Novios.',
      time: 'Hace 2 horas',
      icon: <MapPin className="w-6 h-6 text-kizuna-cyan-400" />,
      color: 'bg-kizuna-cyan-600/10 border-kizuna-cyan-600/20 hover:border-kizuna-cyan-600/40'
    },
    {
      id: 4,
      type: 'heart',
      title: '¡Nueva Adopción!',
      message: 'Max ha encontrado un nuevo hogar gracias a la comunidad.',
      time: 'Hace 4 horas',
      icon: <Heart className="w-6 h-6 text-red-400" />,
      color: 'bg-red-400/10 border-red-400/20 hover:border-red-400/40'
    },
    {
      id: 5,
      type: 'alert',
      title: 'Gato perdido reportado',
      message: 'Se busca a "Michi", gato naranja perdido en la zona de Cedritos.',
      time: 'Hace 6 horas',
      icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
      color: 'bg-yellow-400/10 border-yellow-400/20 hover:border-yellow-400/40'
    },
    {
      id: 6,
      type: 'star',
      title: '¡Nuevo Héroe Kizuna!',
      message: 'Ana ha completado 10 rescates exitosos este mes. ¡Felicidades!',
      time: 'Hace 1 día',
      icon: <Star className="w-6 h-6 text-purple-400" />,
      color: 'bg-purple-400/10 border-purple-400/20 hover:border-purple-400/40'
    },
    {
      id: 7,
      type: 'community',
      title: 'Reunión de Voluntarios',
      message: 'Este fin de semana nos reuniremos para organizar donaciones.',
      time: 'Hace 2 días',
      icon: <Users className="w-6 h-6 text-blue-400" />,
      color: 'bg-blue-400/10 border-blue-400/20 hover:border-blue-400/40'
    }
  ];

  const filteredNotifications = notifications.filter(notif => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'alerts' && notif.type === 'alert') return true;
    if (activeFilter === 'success' && notif.type === 'success') return true;
    if (activeFilter === 'news' && ['info', 'heart', 'star', 'community'].includes(notif.type)) return true;
    return false;
  });

  const filters = [
    { id: 'all', label: 'Todas' },
    { id: 'alerts', label: 'Alertas' },
    { id: 'success', label: 'Rescates' },
    { id: 'news', label: 'Comunidad' }
  ];

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex flex-col items-center px-4">
      <div className="absolute top-28 left-6 z-20">
        <Button variant="secondary" className="glass-panel" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>
      </div>

      <div className="text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-kizuna-cyan-600/20 mx-auto flex items-center justify-center mb-6">
          <Bell className="w-8 h-8 text-kizuna-cyan-400" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Comunidad <span className="text-kizuna-cyan-400">& Notificaciones</span>
        </h1>
        <p className="text-kizuna-text-secondary max-w-lg mx-auto">
          Mantente al tanto de los rescates, adopciones y la actividad reciente de la red KIZUNA en tu zona.
        </p>
      </div>

      <div className="w-full max-w-2xl mb-8 flex flex-wrap justify-center gap-3">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
              activeFilter === filter.id 
                ? 'bg-kizuna-cyan-500 text-white shadow-[0_0_15px_rgba(0,212,255,0.4)]' 
                : 'bg-kizuna-bg-1/50 text-kizuna-text-secondary border border-white/10 hover:border-kizuna-cyan-500/50 hover:text-white'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-2xl space-y-4">
        {filteredNotifications.map((notification) => (
          <GlassCard key={notification.id} className={`p-6 border ${notification.color} transition-all duration-300 hover:scale-[1.02] cursor-pointer`}>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-kizuna-bg-1 border border-white/5 shadow-inner">
                {notification.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-white">{notification.title}</h3>
                  <span className="text-xs font-medium text-kizuna-text-secondary whitespace-nowrap ml-2 bg-black/20 px-2 py-1 rounded-md">{notification.time}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mt-1">
                  {notification.message}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
        {filteredNotifications.length === 0 && (
          <div className="text-center py-12 text-kizuna-text-secondary">
            <Bell className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>No hay notificaciones en esta categoría.</p>
          </div>
        )}
      </div>
    </div>
  );
};
