import { motion } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import { Button } from './ui/Button';
import { Search, Navigation, AlertTriangle, Activity } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import { useNavigate } from 'react-router-dom';

// Custom Minimal Markers
const createPulseMarker = (colorClass: string) => {
  return new L.DivIcon({
    html: renderToString(
      <div className="relative flex items-center justify-center w-8 h-8">
        <div className={`absolute inset-0 rounded-full animate-ping opacity-50 ${colorClass}`}></div>
        <div className={`w-3 h-3 rounded-full ${colorClass} shadow-lg shadow-[${colorClass}] z-10`}></div>
      </div>
    ),
    className: 'bg-transparent border-0',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const markers = {
  urgencia: createPulseMarker('bg-rose-400'),
  maltrato: createPulseMarker('bg-fuchsia-400'),
  abandono: createPulseMarker('bg-orange-400'),
  proceso: createPulseMarker('bg-teal-400'),
};

export const MapSection = () => {
  const navigate = useNavigate();

  return (
    <section id="map" className="py-16 relative overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight">
              Mapa <span className="text-transparent bg-clip-text bg-gradient-to-r from-kizuna-cyan-400 to-blue-500">Interactivo</span>
            </h2>
            <p className="text-gray-400 max-w-xl text-lg leading-relaxed">
              Sistema de monitoreo activo en Bogotá. Observa en tiempo real los reportes, fundaciones cercanas y zonas de alerta.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Button glow onClick={() => navigate('/map')} className="px-8 py-4 text-lg">
              Abrir Mapa Completo
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full rounded-[2.5rem] overflow-hidden border border-white/10 glass-panel shadow-2xl shadow-kizuna-cyan-500/10"
        >
          {/* Animated Map Preview using Leaflet */}
          <div className="absolute inset-0 pointer-events-none z-0">
             <MapContainer 
              center={[4.655, -74.08]} 
              zoom={13} 
              zoomControl={false}
              dragging={false}
              scrollWheelZoom={false}
              doubleClickZoom={false}
              className="w-full h-full bg-[#1a1a1a]"
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution=""
              />
              {/* Radar Circle */}
              <Circle center={[4.655, -74.08]} radius={3000} pathOptions={{ color: '#00E5FF', fillColor: '#00E5FF', fillOpacity: 0.05, weight: 1 }} />
              
              {/* Simulated Reports in Bogota */}
              <Marker position={[4.655, -74.06]} icon={markers.urgencia} />
              <Marker position={[4.63, -74.08]} icon={markers.abandono} />
              <Marker position={[4.68, -74.05]} icon={markers.maltrato} />
              <Marker position={[4.66, -74.09]} icon={markers.proceso} />
              <Marker position={[4.64, -74.10]} icon={markers.urgencia} />
              <Marker position={[4.67, -74.04]} icon={markers.proceso} />
            </MapContainer>
          </div>

          {/* Overlay Content */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none" />

          {/* Floating Panel / Filters Info */}
          <div className="absolute top-8 left-8 flex flex-col gap-3 z-20 pointer-events-auto">
            <GlassCard className="p-5 rounded-2xl w-64 flex flex-col gap-4 bg-black/60 backdrop-blur-md border-white/10">
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                 <span className="text-xs font-bold text-white tracking-widest uppercase">Sistema Activo</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-400/20 flex items-center justify-center border border-rose-400/50">
                   <AlertTriangle className="w-4 h-4 text-rose-400" />
                </div>
                <div>
                   <div className="text-white font-bold text-sm">3 Urgencias</div>
                   <div className="text-gray-400 text-xs">Alta prioridad</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-400/20 flex items-center justify-center border border-teal-400/50">
                   <Activity className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                   <div className="text-white font-bold text-sm">12 En Proceso</div>
                   <div className="text-gray-400 text-xs">Rescates activos</div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Radar Sweep Effect (CSS) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6000px] h-[6000px] rounded-full animate-[spin_10s_linear_infinite] pointer-events-none mix-blend-screen z-10 opacity-30">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent to-kizuna-cyan-500/20 rounded-l-full" />
          </div>

        </motion.div>
      </div>
    </section>
  );
};
