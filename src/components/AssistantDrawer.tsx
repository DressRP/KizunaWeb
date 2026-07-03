import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Bot, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AssistantDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola! Soy el asistente oficial de KIZUNA. ¿En qué te puedo ayudar hoy? Si necesitas reportar una emergencia, dímelo.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const onRegisterAnimalReport = (args: any) => {
    console.log("Registrando reporte:", args);
    setMessages(prev => [...prev, {
      role: 'model',
      text: '✅ Reporte registrado correctamente. Gracias por ayudar a proteger a este animal.'
    }]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: messages.slice(1), // Exclude initial greeting if you want, or send it all
          message: newMessage.text
        }),
      });

      const data = await response.json();

      if (!data.success) {
        let errorMessage = 'Hubo un error inesperado.';
        if (data.code === 503) {
          errorMessage = 'El asistente está atendiendo muchas solicitudes en este momento. Por favor intenta nuevamente en un minuto.';
        } else if (data.code === 429) {
          errorMessage = 'Se alcanzó temporalmente el límite de solicitudes del asistente. Intenta nuevamente más tarde.';
        } else if (data.code === 404) {
          errorMessage = 'El modelo solicitado no está disponible. KIZUNA intentará utilizar otro modelo automáticamente.';
        } else {
          errorMessage = `Error: ${data.message}`;
        }
        setMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
        return;
      }

      if (data.text) {
        setMessages(prev => [...prev, { role: 'model', text: data.text }]);
      }

      if (data.functionCall && data.functionCall.name === 'registerAnimalReport') {
        const args = data.functionCall.args;
        onRegisterAnimalReport(args);
      }

    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'model', text: 'Error de conexión. Intenta nuevamente.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#121212] border-l border-white/10 shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-kizuna-cyan-600/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-kizuna-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Asistente KIZUNA</h3>
                  <p className="text-xs text-kizuna-cyan-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-kizuna-cyan-400 animate-pulse" />
                    En línea
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-kizuna-cyan-600 text-black rounded-tr-sm font-medium' 
                      : 'bg-white/5 border border-white/10 text-white rounded-tl-sm'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-sm flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-3 h-3 text-kizuna-cyan-400 animate-spin" />
                      <span className="text-[10px] text-kizuna-inactive uppercase tracking-widest font-bold">Probando modelos...</span>
                    </div>
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1 h-1 rounded-full bg-kizuna-cyan-400" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 rounded-full bg-kizuna-cyan-400" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 rounded-full bg-kizuna-cyan-400" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div className="p-4 border-t border-white/10 bg-[#1a1a1a]">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Escribe tu mensaje o reporte..."
                  className="w-full bg-black/40 border border-white/10 rounded-full pl-4 pr-12 py-3 text-white text-sm focus:outline-none focus:border-kizuna-cyan-500 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 w-8 h-8 rounded-full bg-kizuna-cyan-600 flex items-center justify-center text-black hover:bg-kizuna-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
