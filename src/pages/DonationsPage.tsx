import { Button } from '../components/ui/Button';
import { ArrowLeft, Wallet, TrendingUp, Users, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';
import { DonationCards } from '../components/DonationCards';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const data = [
  { name: 'Ene', donaciones: 4000, inversion: 2400 },
  { name: 'Feb', donaciones: 3000, inversion: 1398 },
  { name: 'Mar', donaciones: 2000, inversion: 9800 },
  { name: 'Abr', donaciones: 2780, inversion: 3908 },
  { name: 'May', donaciones: 1890, inversion: 4800 },
  { name: 'Jun', donaciones: 2390, inversion: 3800 },
  { name: 'Jul', donaciones: 3490, inversion: 4300 },
];

const distributionData = [
  { name: 'Alimentación', value: 45, color: '#00d4ff' },
  { name: 'Atención Médica', value: 30, color: '#8b5cf6' },
  { name: 'Refugios', value: 15, color: '#f59e0b' },
  { name: 'Operativo', value: 10, color: '#ec4899' },
];

export const DonationsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex flex-col items-center px-4">
      <div className="absolute top-28 left-6 z-20">
        <Button variant="secondary" className="glass-panel" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </Button>
      </div>

      <div className="text-center mb-12">
        <div className="w-20 h-20 rounded-full bg-kizuna-cyan-600/20 mx-auto flex items-center justify-center mb-6">
          <Wallet className="w-8 h-8 text-kizuna-cyan-400" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
          Transparencia y <span className="text-kizuna-cyan-400">Aportes</span>
        </h1>
        <p className="text-kizuna-text-secondary max-w-2xl mx-auto">
          Creemos en la total transparencia. Aquí puedes ver cómo se invierten las donaciones para salvar vidas y qué opciones tienes para contribuir.
        </p>
      </div>

      {/* Stats Cards Section */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-kizuna-cyan-500/20">
              <TrendingUp className="w-6 h-6 text-kizuna-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-kizuna-text-secondary font-medium uppercase tracking-wider">Total Recaudado</p>
              <h3 className="text-3xl font-black text-white">$45.2M</h3>
            </div>
          </div>
          <p className="text-sm text-green-400 flex items-center gap-1">
            <span>↑ 12%</span> vs mes anterior
          </p>
        </GlassCard>
        
        <GlassCard className="p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Heart className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-kizuna-text-secondary font-medium uppercase tracking-wider">Vidas Salvadas</p>
              <h3 className="text-3xl font-black text-white">1,248</h3>
            </div>
          </div>
          <p className="text-sm text-kizuna-text-secondary">
            Gracias a los aportes de la comunidad
          </p>
        </GlassCard>
        
        <GlassCard className="p-6 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-kizuna-text-secondary font-medium uppercase tracking-wider">Donantes Activos</p>
              <h3 className="text-3xl font-black text-white">856</h3>
            </div>
          </div>
          <p className="text-sm text-kizuna-text-secondary">
            Comprometidos mensualmente
          </p>
        </GlassCard>
      </div>

      {/* Dashboard Section */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        <div className="lg:col-span-2">
          <GlassCard className="p-6 md:p-8 h-full">
            <h2 className="text-xl font-bold text-white mb-6">Ingresos vs Inversión (2023)</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorDonaciones" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInversion" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(7, 22, 27, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="donaciones" stroke="#00d4ff" fillOpacity={1} fill="url(#colorDonaciones)" name="Donaciones" />
                  <Area type="monotone" dataKey="inversion" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorInversion)" name="Inversión" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
        
        <div className="lg:col-span-1">
          <GlassCard className="p-6 md:p-8 h-full flex flex-col">
            <h2 className="text-xl font-bold text-white mb-6">Distribución de Fondos</h2>
            <div className="h-[250px] w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(7, 22, 27, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: number) => `${value}%`}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Donation Cards Carousel */}
      <div className="w-full max-w-6xl mt-8">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Elige cómo quieres ayudar</h2>
        <DonationCards />
      </div>
    </div>
  );
};
