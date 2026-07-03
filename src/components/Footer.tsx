import { PawPrint, Twitter, Instagram, Github, Linkedin, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Footer = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="glass-panel border-t border-white/5 pt-20 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <div 
              className="flex items-center gap-2 mb-6 cursor-pointer group"
              onClick={handleLogoClick}
            >
              <div className="w-8 h-8 bg-gradient-to-tr from-kizuna-cyan-600 to-kizuna-cyan-400 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
                <span className="font-black text-black text-lg">K</span>
              </div>
              <span className="text-xl font-black tracking-tighter text-white">KIZUNA</span>
            </div>
            <p className="text-[11px] text-kizuna-inactive leading-relaxed mb-6 font-medium uppercase tracking-widest">
              Plataforma inteligente de rescate animal. Conectando ciudadanos, fundaciones y voluntarios en tiempo real.
            </p>
            <div className="flex gap-2">
              <a href="#" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 text-kizuna-inactive hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 text-kizuna-inactive hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 text-kizuna-inactive hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center hover:bg-white/10 text-kizuna-inactive hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Plataforma</h4>
            <ul className="space-y-4 text-[11px] font-medium uppercase tracking-widest">
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Cómo funciona</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Mapa en vivo</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Para Fundaciones</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Veterinarias</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Comunidad</h4>
            <ul className="space-y-4 text-[11px] font-medium uppercase tracking-widest">
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Historias de rescate</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Blog</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Voluntariado</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Donaciones</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-[11px] font-medium uppercase tracking-widest">
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Privacidad</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Términos de servicio</a></li>
              <li><a href="#" className="text-kizuna-inactive hover:text-kizuna-cyan-300 transition-colors">Contacto</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-medium text-kizuna-inactive uppercase tracking-widest">
          <p>
            © 2026 KIZUNA PLATFORM. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[#00D4FF] fill-[#00D4FF]" />
            <span>in Bogotá</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
