import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { ArrowLeft, AlertTriangle, HeartCrack, MapPin, Siren, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';
import { motion, AnimatePresence } from 'motion/react';

export const ReportPage = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const reportTypes = [
    {
      id: 'abandono',
      title: 'Abandono',
      description: 'Animales sin hogar o que han sido dejados a su suerte en la calle.',
      icon: <HeartCrack className="w-8 h-8 text-yellow-400" />,
      image: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'maltrato',
      title: 'Maltrato',
      description: 'Casos de abuso, crueldad o negligencia hacia un animal.',
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      image: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'urgencia',
      title: 'Urgencia',
      description: 'Animales heridos, enfermos o en riesgo vital inminente.',
      icon: <Siren className="w-8 h-8 text-kizuna-cyan-400" />,
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          saveReport(position.coords.latitude, position.coords.longitude);
        },
        () => {
          // Fallback to default Bogota coordinates with some random offset
          const lat = 4.65 + (Math.random() - 0.5) * 0.05;
          const lng = -74.08 + (Math.random() - 0.5) * 0.05;
          saveReport(lat, lng);
        }
      );
    } else {
      const lat = 4.65 + (Math.random() - 0.5) * 0.05;
      const lng = -74.08 + (Math.random() - 0.5) * 0.05;
      saveReport(lat, lng);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveReport = (lat: number, lng: number) => {
    const typeObj = reportTypes.find(t => t.id === selectedType);
    const newReport = {
      id: Date.now().toString(),
      type: selectedType,
      title: `Reporte de ${typeObj?.title}`,
      description,
      lat,
      lng,
      timestamp: new Date().toISOString(),
      image: uploadedImage || typeObj?.image
    };

    const existingReports = JSON.parse(localStorage.getItem('kizuna_reports') || '[]');
    localStorage.setItem('kizuna_reports', JSON.stringify([...existingReports, newReport]));

    setTimeout(() => {
      setLoading(false);
      navigate('/map');
    }, 1000);
  };

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex flex-col items-center px-4">
      <div className="absolute top-28 left-6 z-20">
        <Button variant="secondary" className="glass-panel" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Reportar <span className="text-kizuna-cyan-400">Emergencia</span>
        </h1>
        <p className="text-kizuna-text-secondary max-w-lg mx-auto">
          Selecciona el tipo de caso que deseas reportar para que podamos coordinar la mejor ayuda posible.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {reportTypes.map((type) => (
          <GlassCard 
            key={type.id} 
            className="relative overflow-hidden group cursor-pointer h-[400px] flex flex-col justify-end"
            onClick={() => setSelectedType(type.id)}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-kizuna-bg-1/80 group-hover:bg-kizuna-bg-1/40 transition-colors duration-500 z-10" />
              <img 
                src={type.image} 
                alt={type.title} 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-125 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kizuna-bg-1 via-kizuna-bg-1/80 to-transparent z-10" />
            </div>

            {/* Content */}
            <div className="relative z-20 p-8 transform group-hover:-translate-y-4 transition-transform duration-500">
              <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center mb-6">
                {type.icon}
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">{type.title}</h2>
              <p className="text-kizuna-text-secondary text-sm line-clamp-3">
                {type.description}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>

      <AnimatePresence>
        {selectedType && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-kizuna-bg-1 border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-kizuna-cyan-500 to-blue-500" />
              <button 
                onClick={() => setSelectedType(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
              
              <h3 className="text-2xl font-bold text-white mb-2">Completar Reporte</h3>
              <p className="text-gray-400 text-sm mb-6 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-kizuna-cyan-400" /> 
                Se usará tu ubicación actual para el mapa
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Descripción del caso</label>
                  <textarea 
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe la situación, estado del animal, color, tamaño..."
                    className="w-full bg-black/30 border border-white/10 rounded-xl p-3 text-white placeholder-gray-500 focus:outline-none focus:border-kizuna-cyan-500 transition-colors h-32 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Foto del caso (Opcional)</label>
                  <div className="relative">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label 
                      htmlFor="photo-upload"
                      className="flex items-center justify-center w-full bg-black/30 border border-dashed border-white/20 rounded-xl p-4 text-gray-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                    >
                      {uploadedImage ? (
                        <div className="relative w-full h-32 rounded-lg overflow-hidden">
                          <img src={uploadedImage} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white text-sm font-bold flex items-center gap-2"><Camera className="w-4 h-4"/> Cambiar foto</span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Camera className="w-6 h-6" />
                          <span className="text-sm">Subir una foto del animal</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full py-3 mt-2 flex justify-center items-center"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Enviar Reporte'
                  )}
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
