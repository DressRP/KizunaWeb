import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Siren, HeartCrack, AlertTriangle, Activity, MapPin, Navigation, Trash2, Edit2, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Fix leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker generator for different categories with elegant minimal design
const createCustomMarker = (IconComponent: any, config: { text: string, border: string, bg: string, shadow: string }) => {
  const iconHtml = renderToString(
    <div className="relative group flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.15] z-10">
      {/* Subtle outer glow on hover */}
      <div className={`absolute -inset-2 rounded-full opacity-0 group-hover:opacity-20 animate-pulse transition-opacity ${config.bg}`}></div>
      {/* Main minimal pin */}
      <div className={`relative flex items-center justify-center w-10 h-10 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md border-[1.5px] ${config.border} shadow-xl z-20`}>
         <IconComponent className={`w-5 h-5 ${config.text}`} strokeWidth={2} />
      </div>
      {/* Small dot underneath to point the exact location */}
      <div className={`w-1.5 h-1.5 rounded-full mt-1 ${config.bg} ${config.shadow} z-20`}></div>
    </div>
  );

  return new L.DivIcon({
    html: iconHtml,
    className: 'bg-transparent border-0',
    iconSize: [40, 52],
    iconAnchor: [20, 52],
    popupAnchor: [0, -45],
  });
};

const markers: Record<string, any> = {
  urgencia: createCustomMarker(Siren, { text: 'text-rose-400', border: 'border-rose-400/50', bg: 'bg-rose-400', shadow: 'shadow-[0_0_8px_rgba(251,113,133,0.8)]' }),
  maltrato: createCustomMarker(AlertTriangle, { text: 'text-fuchsia-400', border: 'border-fuchsia-400/50', bg: 'bg-fuchsia-400', shadow: 'shadow-[0_0_8px_rgba(232,121,249,0.8)]' }),
  abandono: createCustomMarker(HeartCrack, { text: 'text-orange-400', border: 'border-orange-400/50', bg: 'bg-orange-400', shadow: 'shadow-[0_0_8px_rgba(251,146,60,0.8)]' }),
  proceso: createCustomMarker(Activity, { text: 'text-teal-400', border: 'border-teal-400/50', bg: 'bg-teal-400', shadow: 'shadow-[0_0_8px_rgba(45,212,191,0.8)]' }),
};

const userMarker = createCustomMarker(Navigation, { text: 'text-blue-400', border: 'border-blue-400/50', bg: 'bg-blue-400', shadow: 'shadow-[0_0_8px_rgba(96,165,250,0.8)]' });

const MapController = ({ center }: { center: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 14);
    }
  }, [center, map]);
  return null;
};

export const InteractiveMapPage = () => {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [showGpsModal, setShowGpsModal] = useState(false);
  const [reports, setReports] = useState<any[]>([]);
  const [editingReport, setEditingReport] = useState<any | null>(null);
  const [editDescription, setEditDescription] = useState('');
  const [editImage, setEditImage] = useState<string | null>(null);

  useEffect(() => {
    const asked = localStorage.getItem('kizuna_gps_asked');
    if (!asked) {
      setShowGpsModal(true);
    } else {
      requestLocation(false); // Try silently if already asked
    }

    const saved = localStorage.getItem('kizuna_reports');
    if (saved) {
      setReports(JSON.parse(saved));
    }
  }, []);

  const requestLocation = (showError = false) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude]);
          setShowGpsModal(false);
          localStorage.setItem('kizuna_gps_asked', 'true');
        },
        (err) => {
          if (showError) console.error("GPS Error:", err);
          setShowGpsModal(false);
          localStorage.setItem('kizuna_gps_asked', 'true');
        }
      );
    }
  };

  const handleDeclineGps = () => {
    setShowGpsModal(false);
    localStorage.setItem('kizuna_gps_asked', 'true');
  };

  const handleDeleteReport = (id: string) => {
    const updated = reports.filter(r => r.id !== id);
    setReports(updated);
    localStorage.setItem('kizuna_reports', JSON.stringify(updated));
  };

  const handleEditOpen = (report: any) => {
    setEditingReport(report);
    setEditDescription(report.description);
    setEditImage(report.image);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = reports.map(r => r.id === editingReport.id ? { ...r, description: editDescription, image: editImage } : r);
    setReports(updated);
    localStorage.setItem('kizuna_reports', JSON.stringify(updated));
    setEditingReport(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#1a1a1a]">
      <style>{`
        .leaflet-popup-content-wrapper {
          padding: 0;
          overflow: hidden;
          border-radius: 1rem;
          background-color: #ffffff;
        }
        .leaflet-popup-content {
          margin: 0;
          width: 256px !important;
        }
        .leaflet-container {
          background-color: #1a1a1a;
        }
      `}</style>

      {/* GPS Permission Modal */}
      <AnimatePresence>
        {showGpsModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-kizuna-bg-1 border border-white/10 rounded-3xl p-6 shadow-2xl relative text-center"
            >
              <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Activar Ubicación</h3>
              <p className="text-gray-400 mb-6">
                Para mostrarte los casos más cercanos y ubicarte en el mapa, necesitamos acceso a tu ubicación GPS.
              </p>
              <div className="flex flex-col gap-3">
                <Button variant="primary" onClick={() => requestLocation(true)} className="w-full py-3 bg-blue-500 hover:bg-blue-600">
                  Permitir Ubicación
                </Button>
                <Button variant="secondary" onClick={handleDeclineGps} className="w-full py-3 border-white/20 text-gray-300">
                  Ahora no
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top navigation overlay with high z-index to avoid map overlap */}
      <div className="absolute top-28 left-6 z-[1000]">

      <AnimatePresence>
        {editingReport && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-kizuna-bg-1 border border-white/10 rounded-3xl p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setEditingReport(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
              
              <h3 className="text-2xl font-bold text-white mb-6">Editar Reporte</h3>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Descripción del caso</label>
                  <textarea 
                    required
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition-colors h-32 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Foto del caso</label>
                  <div className="relative">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="edit-photo-upload"
                    />
                    <label 
                      htmlFor="edit-photo-upload"
                      className="flex items-center justify-center w-full bg-black/30 border border-dashed border-white/20 rounded-xl p-4 text-gray-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                    >
                      {editImage ? (
                        <div className="relative w-full h-32 rounded-lg overflow-hidden">
                          <img src={editImage} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white text-sm font-bold flex items-center gap-2"><Camera className="w-4 h-4"/> Cambiar foto</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Camera className="w-6 h-6" />
                          <span className="text-sm">Subir nueva foto</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full py-3 mt-2 bg-blue-500 hover:bg-blue-600 border-none"
                >
                  Guardar Cambios
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
        <Button variant="outline" className="backdrop-blur-xl border-white/20 shadow-2xl hover:scale-105 transition-transform" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Button>
      </div>

      {/* Floating Info Panel */}
      <div className="absolute top-28 right-6 z-[1000] hidden md:flex flex-col gap-3">
        <div className="glass-panel backdrop-blur-xl bg-kizuna-bg-1/80 border-white/20 p-4 rounded-2xl shadow-2xl">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Casos en Mapa
          </h3>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-rose-400 border-2 border-white flex items-center justify-center shadow-lg"><Siren className="w-4 h-4 text-white" /></div>
              <span className="text-sm font-medium text-gray-200">Urgencias</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-400 border-2 border-white flex items-center justify-center shadow-lg"><AlertTriangle className="w-4 h-4 text-white" /></div>
              <span className="text-sm font-medium text-gray-200">Maltrato</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-400 border-2 border-white flex items-center justify-center shadow-lg"><HeartCrack className="w-4 h-4 text-white" /></div>
              <span className="text-sm font-medium text-gray-200">Abandono</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-400 border-2 border-white flex items-center justify-center shadow-lg"><Activity className="w-4 h-4 text-white" /></div>
              <span className="text-sm font-medium text-gray-200">En Proceso</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full relative">
        <MapContainer 
          center={userLocation || [4.65, -74.08]} 
          zoom={13} 
          zoomControl={false}
          className="w-full h-screen bg-[#1a1a1a]"
        >
          <MapController center={userLocation} />
          {/* Dark map with pastel tones for better contrast */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />
          <ZoomControl position="bottomright" />
          
          {userLocation && (
            <Marker position={userLocation} icon={userMarker}>
              <Popup className="border-0">
                <div className="p-3 text-center">
                  <h3 className="font-bold text-gray-900">Estás aquí</h3>
                </div>
              </Popup>
            </Marker>
          )}

          {/* User Reports from localStorage */}
          {reports.map((report) => {
            const buttonColor = 
              report.type === 'urgencia' ? 'bg-rose-400 hover:bg-rose-500' :
              report.type === 'maltrato' ? 'bg-fuchsia-400 hover:bg-fuchsia-500' :
              report.type === 'abandono' ? 'bg-orange-400 hover:bg-orange-500' :
              'bg-teal-400 hover:bg-teal-500';
              
            return (
            <Marker key={report.id} position={[report.lat, report.lng]} icon={markers[report.type] || markers.urgencia}>
              <Popup className="border-0">
                <div className="p-0">
                  {report.image && <img src={report.image} alt={report.title} className="w-full h-32 object-cover" />}
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">{report.title}</h3>
                    <p className="text-xs text-gray-500 mb-2">Reportado por ti</p>
                    <p className="text-sm text-gray-700 mb-4 line-clamp-2">{report.description}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditOpen(report)}
                        className={`flex-1 text-white font-bold py-2 rounded-xl transition-colors ${buttonColor} flex items-center justify-center gap-1`}
                      >
                        <Edit2 className="w-4 h-4"/> Editar
                      </button>
                      <button 
                        onClick={() => handleDeleteReport(report.id)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 rounded-xl transition-colors"
                      >
                        <Trash2 className="w-5 h-5"/>
                      </button>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          )})}

          {/* Static Mock Markers */}
          <Marker position={[4.655, -74.06]} icon={markers.urgencia}>
            <Popup className="border-0">
              <div className="p-0">
                <img src="https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&q=80&w=400" alt="Perrito Herido" className="w-full h-32 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">Perrito Atropellado</h3>
                  <p className="text-xs text-gray-500 mb-2">Cra 7 con Calle 45</p>
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">Perrito de raza mixta fue atropellado, necesita atención veterinaria urgente.</p>
                  <button className="w-full bg-rose-400 hover:bg-rose-500 text-white font-bold py-2 rounded-xl transition-colors">
                    Ayudar Ahora
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
          
          <Marker position={[4.63, -74.08]} icon={markers.abandono}>
            <Popup className="border-0">
              <div className="p-0">
                <img src="https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&q=80&w=400" alt="Cachorros" className="w-full h-32 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">Cachorros en Caja</h3>
                  <p className="text-xs text-gray-500 mb-2">Parque Teusaquillo</p>
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">Tres gatitos bebés abandonados en una caja de cartón por el parque.</p>
                  <button className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-2 rounded-xl transition-colors">
                    Ofrecer Hogar
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
          
          <Marker position={[4.68, -74.05]} icon={markers.maltrato}>
            <Popup className="border-0">
              <div className="p-0">
                <img src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=400" alt="Gato encerrado" className="w-full h-32 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">Gato Encerrado</h3>
                  <p className="text-xs text-gray-500 mb-2">Zona Norte, Calle 100</p>
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">Gato aparentemente desnutrido encerrado en balcón sin agua.</p>
                  <button className="w-full bg-fuchsia-400 hover:bg-fuchsia-500 text-white font-bold py-2 rounded-xl transition-colors">
                    Ver Detalles
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>

          <Marker position={[4.66, -74.09]} icon={markers.proceso}>
            <Popup className="border-0">
              <div className="p-0">
                <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400" alt="Perro en recuperación" className="w-full h-32 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">En Recuperación</h3>
                  <p className="text-xs text-gray-500 mb-2">Clínica Veterinaria Central</p>
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">Perro rescatado hace 2 días, actualmente estable y recibiendo suero.</p>
                  <button className="w-full bg-teal-400 hover:bg-teal-500 text-white font-bold py-2 rounded-xl transition-colors">
                    Seguir Caso
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};
