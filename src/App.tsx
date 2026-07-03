import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackgroundMap } from './components/BackgroundMap';
import { Home } from './pages/Home';
import { InteractiveMapPage } from './pages/InteractiveMapPage';
import { ReportPage } from './pages/ReportPage';
import { AdoptionsPage } from './pages/AdoptionsPage';
import { CommunityPage } from './pages/CommunityPage';
import { DonationsPage } from './pages/DonationsPage';
import { TrackingPage } from './pages/TrackingPage';
import { AssistantDrawer } from './components/AssistantDrawer';
import { Bot } from 'lucide-react';
import { useState } from 'react';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-kizuna-text-primary relative overflow-x-hidden">
      <ScrollToTop />
      
      {/* Sleek Theme Background Elements */}
      <div className="fixed inset-0 z-[-20] pointer-events-none bg-kizuna-bg-1">
        <BackgroundMap />
        <div className="absolute inset-0 bg-gradient-to-b from-kizuna-bg-1/80 via-kizuna-bg-1/20 to-kizuna-bg-1 z-10" />
        
        {/* Simulated activity dots on the background map */}
        <div className="absolute top-[20%] left-[30%] w-2 h-2 bg-kizuna-cyan-500 rounded-full blur-[2px] opacity-40 z-20 animate-pulse" />
        <div className="absolute top-[60%] left-[70%] w-3 h-3 bg-kizuna-cyan-400 rounded-full blur-[3px] opacity-30 z-20 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[40%] left-[80%] w-1.5 h-1.5 bg-kizuna-cyan-300 rounded-full blur-[1px] opacity-50 z-20 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[75%] left-[25%] w-2.5 h-2.5 bg-kizuna-cyan-500 rounded-full blur-[2px] opacity-20 z-20 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="fixed inset-0 bg-grid -z-10 pointer-events-none opacity-30"></div>
      
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00D4FF] opacity-[0.05] blur-[150px] -z-10 rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#5CF4FF] opacity-[0.05] blur-[120px] -z-10 rounded-full pointer-events-none"></div>

      <Navbar />

      <main className="relative z-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<InteractiveMapPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/adoptions" element={<AdoptionsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/donations" element={<DonationsPage />} />
          <Route path="/tracking" element={<TrackingPage />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating Assistant Button */}
      <button 
        onClick={() => setAssistantOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-kizuna-cyan-600 rounded-full shadow-[0_0_20px_rgba(0,212,255,0.4)] flex items-center justify-center text-black hover:scale-110 transition-transform"
      >
        <Bot className="w-6 h-6" />
      </button>

      <AssistantDrawer isOpen={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}
