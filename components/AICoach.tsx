
import React, { useState } from 'react';
import { askCoach } from '../services/geminiService';

export const AICoach: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'coach', text: string}[]>([
    { role: 'coach', text: 'Olá! Sou seu Coach da Mentoria. Como posso te ajudar a começar seus treinos guiados hoje?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    const messageText = input.trim();
    if (!messageText || loading) return;
    
    // Atualiza interface imediatamente para melhor UX
    const userMsg = { role: 'user' as const, text: messageText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Envia apenas a string limpa para evitar problemas de serialização circular
      const response = await askCoach(messageText);
      setMessages(prev => [...prev, { role: 'coach' as const, text: response }]);
    } catch (err) {
      console.error("Chat Handling Error:", String(err));
      setMessages(prev => [...prev, { role: 'coach' as const, text: "Tive um pequeno problema técnico, mas já estou de volta. Como posso ajudar?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={(e) => { e.preventDefault(); setIsOpen(true); }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="ml-2 font-semibold hidden md:inline">Dúvida da Mentoria?</span>
        </button>
      ) : (
        <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-emerald-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-emerald-600 p-4 text-white flex justify-between items-center">
            <div className="flex flex-col">
               <h3 className="font-bold leading-tight">Coach de Mentoria</h3>
               <span className="text-[10px] opacity-75 uppercase tracking-widest">Suporte Online 24/7</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-emerald-200 transition-colors p-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-emerald-600 text-white rounded-br-none shadow-md' : 'bg-white border text-gray-700 rounded-bl-none shadow-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border p-3 rounded-2xl rounded-bl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 border-t bg-white flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Sua dúvida sobre o treino..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              disabled={loading}
            />
            <button 
              onClick={(e) => { e.preventDefault(); handleSend(); }} 
              disabled={loading || !input.trim()}
              className={`bg-emerald-600 text-white p-2.5 rounded-xl transition-all ${loading || !input.trim() ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:bg-emerald-700 active:scale-95 shadow-md'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
