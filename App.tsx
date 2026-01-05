
import React, { useState } from 'react';
import { BONUSES, FAQS } from './constants';
import { AICoach } from './components/AICoach';

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  // Link de checkout oficial fornecido pelo usuário
  const CHECKOUT_URL = "https://www.ggcheckout.com/checkout/v2/3C5xbzWPhSDC1GzZiASo";

  const features = [
    { 
      title: "Plano de 6 Dias", 
      desc: "Protocolo de choque para ver os primeiros 3kg indo embora rapidamente.", 
      details: "Você receberá um guia passo a passo para cada um dos 6 dias. Não é apenas exercício; é uma estratégia de empilhamento metabólico onde cada dia prepara seu corpo para queimar mais gordura no dia seguinte.",
      icon: "⚡" 
    },
    { 
      title: "Aula de Execução", 
      desc: "Aprenda a técnica correta para evitar lesões e maximizar resultados.", 
      details: "Aulas em vídeo focadas na biomecânica dos movimentos. Mostramos os erros comuns que impedem as pessoas de emagrecer e como ativar 100% das fibras musculares.",
      icon: "🎥" 
    },
    { 
      title: "Metodologia Casa Total", 
      desc: "Protocolo desenhado para ser feito no seu quarto ou sala.", 
      details: "Desenvolvemos um sistema que ignora a necessidade de academia. Usamos a 'engenharia de movimento' para transformar espaços pequenos no seu centro de treinamento.",
      icon: "🏠" 
    },
    { 
      title: "Aceleração Metabólica", 
      desc: "Estratégias mentoradas para manter a queima de gordura pós-treino.", 
      details: "Entenda como ativar o efeito Afterburn. Com as sequências certas, seu corpo continua consumindo calorias em taxas elevadas por até 36 horas após o treino.",
      icon: "🔥" 
    },
    { 
      title: "Suporte Personal", 
      desc: "Acompanhamento direto para tirar suas dúvidas.", 
      details: "Acesso a um canal de comunicação onde nossa equipe analisa suas dificuldades e adapta o plano à sua rotina pessoal.",
      icon: "🤝" 
    },
    { 
      title: "Comunidade Digital", 
      desc: "Acesso ao ambiente exclusivo de alunos.", 
      details: "Um ecossistema de motivação. Compartilhe suas vitórias diárias e sinta a energia de um grupo que busca o mesmo objetivo que você.",
      icon: "👥" 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-emerald-200 font-['Inter']">
      {/* Top Banner de Escassez */}
      <div className="bg-emerald-600 text-white py-2 text-center text-xs md:text-sm font-bold animate-pulse px-4 uppercase tracking-wider">
        ⚡ ÚLTIMAS VAGAS COM DESCONTO: Válido apenas para os próximos 10 minutos!
      </div>

      {/* Hero Section */}
      <section className="pt-12 pb-16 px-4 bg-white border-b">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6 italic">
            Emagreça Online: <span className="text-emerald-600">Perca 3 kg em 6 dias</span> com esse método
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Acompanhamento direto e simplificado para quem não tem tempo a perder e quer resultados visíveis sem sair de casa.
          </p>

          {/* Imagem do Infográfico (Portrait 9:16) */}
          <div className="relative aspect-[9/16] w-full max-w-[280px] md:max-w-xs mx-auto rounded-3xl shadow-2xl overflow-hidden border-4 border-emerald-500 bg-black mb-10 group">
            <img 
              src="https://imgur.com/1C2utv8.png" 
              alt="Infográfico explicativo do método" 
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <a 
              href={CHECKOUT_URL}
              className="bg-orange-500 hover:bg-orange-600 text-white text-xl md:text-3xl font-black py-6 px-12 rounded-2xl shadow-[0_8px_0_rgb(194,65,12)] hover:translate-y-1 hover:shadow-[0_4px_0_rgb(194,65,12)] transition-all mb-4 w-full md:w-auto uppercase tracking-tighter text-center"
            >
              QUERO EMAGRECER AGORA
            </a>
            <p className="text-sm text-gray-500 flex items-center gap-2 font-medium">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
              Sua vaga está garantida por tempo limitado
            </p>
          </div>
        </div>
      </section>

      {/* Barra de Status da Matrícula */}
      <section className="py-12 bg-emerald-50 border-b">
        <div className="max-w-4xl mx-auto px-4">
           <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-emerald-200 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 </div>
                 <div>
                    <h3 className="font-bold text-xl uppercase tracking-tighter">Status: Confirmado</h3>
                    <p className="text-gray-500 text-sm">O sistema identificou sua reserva exclusiva para a tutoria.</p>
                 </div>
              </div>
              <div className="text-center md:text-right border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 border-emerald-100">
                 <p className="text-xs text-gray-400 uppercase font-bold mb-1">Disponibilidade</p>
                 <div className="text-2xl font-black text-emerald-600">VAGA DISPONÍVEL</div>
              </div>
           </div>
        </div>
      </section>

      {/* Seção de Conteúdo da Tutoria */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-12 tracking-tighter uppercase">O QUE VOCÊ RECEBE NA TUTORIA</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, i) => (
              <div 
                key={i} 
                onClick={() => setActiveFeature(activeFeature === i ? null : i)}
                className={`cursor-pointer p-8 rounded-2xl transition-all duration-300 border-2 text-center group relative ${
                  activeFeature === i 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xl scale-105 z-10' 
                    : 'bg-white text-gray-900 border-gray-100 hover:border-emerald-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className={`text-4xl mb-4 transition-transform duration-500 ${activeFeature === i ? 'scale-125 rotate-6' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase tracking-tighter">{item.title}</h3>
                <p className={`text-sm ${activeFeature === i ? 'text-emerald-50' : 'text-gray-600'}`}>
                  {item.desc}
                </p>
                
                <div className={`overflow-hidden transition-all duration-500 ease-in-out text-left ${
                  activeFeature === i ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
                }`}>
                  <div className="p-5 bg-white/10 rounded-xl text-sm leading-relaxed border border-white/20">
                    <p className="font-medium text-emerald-50">{item.details}</p>
                  </div>
                </div>
                
                {activeFeature !== i && (
                  <div className="mt-4 text-emerald-500 text-[10px] font-bold uppercase tracking-widest animate-bounce">Clique para saber mais</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prova Social com Imagens Reais */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-12 uppercase tracking-tighter">RESULTADOS REAIS</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { 
                text: "O suporte personal fez toda a diferença. Perdi 3.5kg já nos primeiros 6 dias seguindo as aulas de execução.", 
                name: "Mariana S.", 
                result: "Perdeu 3.5kg em 6 dias",
                imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
              },
              { 
                text: "A metodologia Casa Total é perfeita pra quem não tem tempo. Faço tudo na sala de casa e os treinos são rápidos.", 
                name: "Ricardo F.", 
                result: "Perdeu 5kg em 2 semanas",
                imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
              },
              { 
                text: "A aceleração metabólica funciona. Sinto meu corpo queimando gordura o dia todo após o treino matinal.", 
                name: "Ana Paula L.", 
                result: "Perdeu 4.2kg",
                imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop"
              },
            ].map((user, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                <div className="flex gap-1 text-orange-400 mb-4">
                  {[...Array(5)].map((_, j) => <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{user.text}"</p>
                <div className="flex items-center gap-4 border-t pt-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-500 shadow-md transform transition-transform group-hover:scale-110">
                    <img src={user.imageUrl} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-emerald-600 font-extrabold uppercase tracking-widest">{user.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus Exclusivos */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter uppercase text-emerald-900">BÔNUS EXCLUSIVOS</h2>
          <p className="text-gray-500 mb-12">Ao garantir sua vaga hoje, você leva todo esse material sem custo adicional.</p>
          <div className="grid md:grid-cols-2 gap-8">
            {BONUSES.map((bonus, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-3xl border-2 border-emerald-100 text-left relative overflow-hidden group hover:border-emerald-300 transition-colors">
                <div className="text-5xl mb-6">{bonus.icon}</div>
                <h3 className="text-2xl font-black text-emerald-900 mb-2 uppercase tracking-tighter">{bonus.title}</h3>
                <p className="text-emerald-800 text-sm mb-6 leading-relaxed">{bonus.description}</p>
                <div className="flex items-center justify-between border-t border-emerald-200 pt-4 font-bold">
                   <span className="text-gray-400 line-through text-xs">De {bonus.value}</span>
                   <span className="text-emerald-600 uppercase text-xs tracking-widest">Incluso Grátis</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Oferta Final e Garantia */}
      <section id="oferta" className="py-24 px-4 bg-emerald-50 relative overflow-hidden">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-t-8 border-emerald-500 relative z-10">
          <div className="p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter text-gray-900">COMECE AGORA</h3>
            <div className="flex flex-col items-center mb-10">
              <span className="text-gray-400 line-through text-xl font-medium">De R$ 197,00</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">Por apenas</span>
                <span className="text-6xl md:text-7xl font-black text-emerald-600 tracking-tighter">R$ 29,90</span>
              </div>
              <p className="text-gray-500 mt-2 font-semibold">Pagamento Único • Sem Mensalidades</p>
            </div>
            
            <a 
              href={CHECKOUT_URL}
              className="inline-block w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xl md:text-3xl font-black py-8 px-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all mb-8 uppercase tracking-tighter transform hover:-translate-y-1 text-center"
            >
              GARANTIR MINHA VAGA
            </a>
            
            <div className="mt-8 border-t pt-10 flex flex-col items-center bg-gray-50 -mx-12 px-8 pb-10">
               <div className="relative w-24 h-24 mb-6">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="45" fill="#facc15" />
                    <text x="50" y="55" textAnchor="middle" fill="#854d0e" fontSize="28" fontWeight="900">7</text>
                    <text x="50" y="75" textAnchor="middle" fill="#854d0e" fontSize="10" fontWeight="800">DIAS</text>
                  </svg>
               </div>
               <h4 className="font-black text-xl mb-3 text-gray-900 uppercase tracking-tighter">GARANTIA INCONDICIONAL DE 7 DIAS</h4>
               <p className="text-gray-600 text-sm leading-relaxed max-w-sm mx-auto font-medium px-4">
                 Teste o método por uma semana inteira. Se não amar os resultados, devolvemos seu dinheiro imediatamente. <span className="text-emerald-600 font-bold">Sem perguntas.</span>
               </p>
               <div className="mt-8 flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                  <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6" />
                  <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6" />
                  <img src="https://img.icons8.com/color/48/pix.png" alt="Pix" className="h-6" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12 uppercase tracking-tighter">PERGUNTAS FREQUENTES</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 cursor-pointer hover:border-emerald-200 transition-colors">
                <summary className="flex items-center justify-between font-bold text-lg text-gray-900 list-none">
                  {faq.question}
                  <span className="transition-transform duration-300 group-open:rotate-180">
                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <div className="mt-4 text-gray-600 leading-relaxed border-t border-emerald-50 pt-5 text-sm md:text-base">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA de Rodapé */}
      <div className="bg-emerald-900 py-20 px-4 text-center">
         <h2 className="text-white text-3xl font-black mb-8 uppercase tracking-tighter">PRONTO PARA A SUA TRANSFORMAÇÃO?</h2>
         <a 
           href={CHECKOUT_URL}
           className="inline-block bg-emerald-500 hover:bg-emerald-400 text-white font-black py-5 px-12 rounded-xl shadow-lg transition-all uppercase tracking-widest text-sm text-center"
         >
           QUERO COMEÇAR AGORA
         </a>
      </div>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black text-white text-center">
        <p className="text-xs opacity-50 mb-6 uppercase tracking-widest font-bold">Mentoria Emagrecimento em Casa &copy; {new Date().getFullYear()}</p>
        <div className="flex justify-center flex-wrap gap-8 text-[10px] opacity-40 uppercase font-black tracking-tighter">
          <a href="#" className="hover:text-emerald-400 transition-colors">Privacidade</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Contato</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Suporte</a>
        </div>
      </footer>

      <AICoach />
    </div>
  );
};

export default App;
