
import React, { useState } from 'react';
import { BONUSES, FAQS } from './constants';
import { AICoach } from './components/AICoach';

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const CHECKOUT_URL = "https://www.ggcheckout.com/checkout/v2/3C5xbzWPhSDC1GzZiASo";

  const features = [
    { 
      title: "Plano de 5 Dias", 
      desc: "Protocolo de choque para ver os primeiros 3kg indo embora naturalmente.", 
      details: "Estratégia de empilhamento metabólico que ativa a queima de gordura sem depender de substâncias químicas que destroem sua saúde.",
      icon: "⚡" 
    },
    { 
      title: "Ativação Metabólica", 
      desc: "Aprenda a ligar a chave da queima de gordura em repouso.", 
      details: "Diferente de remédios que apenas 'enganam' o cérebro, nós ensinamos o seu corpo a trabalhar de forma eficiente e natural.",
      icon: "🔥" 
    },
    { 
      title: "Preservação Muscular", 
      desc: "Emagreça mantendo o tônus e a firmeza da pele.", 
      details: "Medicamentos injetáveis causam perda massiva de massa magra. Nosso método foca em queimar gordura e fortalecer o músculo.",
      icon: "💪" 
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-100 font-['Inter']">
      {/* Header Estilo Notícia */}
      <nav className="bg-white border-b sticky top-0 z-50 py-3 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white px-2 py-0.5 rounded font-black text-xs italic tracking-tighter uppercase">Breaking Health News</span>
            <span className="text-slate-400 text-[10px] hidden md:block">ATUALIZADO AGORA</span>
          </div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest hidden md:block">Dossiê Especial: O Fim das "Canetas Mágicas"</div>
        </div>
      </nav>

      {/* Manchete Principal (Headline de Impacto) */}
      <header className="bg-white pt-10 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 mb-6">
            ALERTA: O Preço Oculto das "Canetas Emagrecedoras" – Por que 90% dos usuários recuperam o peso (e o que a Anvisa diz sobre isso)
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-8 border-l-4 border-red-500 pl-6">
            Enquanto Mounjaro e Ozempic prometem milagres, estudos apontam para o temido <span className="text-red-600 font-bold">efeito rebote</span> e riscos graves à saúde. Conheça a alternativa natural que ativa o metabolismo sem destruir seu corpo.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-400 font-medium">
             <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&h=100&auto=format&fit=crop" alt="Redator" />
             </div>
             <div>
                <p className="text-slate-900 font-bold">Por: Especialista em Metabolismo Humano</p>
                <p>Publicado em: {new Date().toLocaleDateString('pt-BR')}</p>
             </div>
          </div>
        </div>
      </header>

      {/* Conteúdo Persuasivo (O Artigo) */}
      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-slate lg:prose-xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-slate-800">A armadilha dos R$ 1.000,00 por mês</h2>
        <p className="mb-6 leading-relaxed">
           Você já viu a propaganda: uma picada por semana e os quilos desaparecem. O que eles não contam é que medicamentos como <strong>Mounjaro e Ozempic</strong> não ensinam seu corpo a queimar gordura; eles apenas desligam sua fome de forma artificial.
        </p>
        <p className="mb-8 leading-relaxed">
           Segundo <strong>estudos divulgados pela CNN Brasil</strong>, o índice de abandono é altíssimo devido aos efeitos colaterais. A <strong>Anvisa</strong> já emitiu alertas sobre problemas digestivos severos e até riscos de complicações na visão. Mas o pior é o que acontece depois que você para de usar.
        </p>

        {/* Quadro Comparativo */}
        <div className="my-16 bg-white rounded-3xl border-2 border-slate-200 overflow-hidden shadow-xl not-prose">
          <div className="bg-slate-900 text-white p-6 text-center">
            <h3 className="text-xl font-bold uppercase tracking-widest">Comparativo de Saúde</h3>
          </div>
          <div className="grid md:grid-cols-2">
            {/* Injectáveis */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-slate-100 bg-red-50/30">
              <h4 className="text-red-600 font-black text-lg mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                INJETÁVEIS (Ozempic/Mounjaro)
              </h4>
              <ul className="space-y-3 text-sm font-medium text-slate-600">
                <li className="flex gap-2">❌ Perda massiva de massa muscular</li>
                <li className="flex gap-2">❌ 90% de chance de efeito rebote</li>
                <li className="flex gap-2">❌ Custo de R$ 800 a R$ 1.500/mês</li>
                <li className="flex gap-2">❌ Dependência química vitalícia</li>
                <li className="flex gap-2">❌ Náuseas, vômitos e tonturas</li>
              </ul>
            </div>
            {/* Mentoria */}
            <div className="p-8 bg-emerald-50/30">
              <h4 className="text-emerald-600 font-black text-lg mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                MENTORIA EMAGRECIMENTO
              </h4>
              <ul className="space-y-3 text-sm font-medium text-slate-700">
                <li className="flex gap-2">✅ Emagrecimento natural e sustentável</li>
                <li className="flex gap-2">✅ Ativação metabólica real (natural)</li>
                <li className="flex gap-2">✅ Custo acessível (R$ 29,90 único)</li>
                <li className="flex gap-2">✅ Preservação da massa muscular</li>
                <li className="flex gap-2">✅ Suporte personalizado (Sem canetas)</li>
              </ul>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-6 text-slate-800">A solução que eles tentam esconder</h3>
        <p className="mb-6 leading-relaxed">
           O seu corpo tem uma "chave" metabólica que pode ser ativada com os estímulos certos. Quando você usa o nosso <strong>Protocolo de 5 Dias</strong>, você não está apenas deixando de comer; você está ensinando seu corpo a usar a gordura estocada como fonte primária de energia.
        </p>
      </article>

      {/* Seção da Oferta (A Solução Encontrada) */}
      <section className="bg-emerald-600 py-20 px-4 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight italic">
            Saia do ciclo dos remédios e assuma o controle do seu corpo
          </h2>
          <p className="text-emerald-50 text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Garanta sua vaga na Mentoria e receba o Protocolo de Choque de 5 Dias para os primeiros resultados visíveis.
          </p>
          <div className="flex justify-center mb-10">
            <div className="relative aspect-[9/16] w-full max-w-[280px] rounded-3xl shadow-2xl overflow-hidden border-4 border-white bg-black group">
              <img 
                src="https://imgur.com/UzZwCoZ.png" 
                alt="Infográfico" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <a 
            href={CHECKOUT_URL}
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white text-2xl md:text-4xl font-black py-8 px-14 rounded-2xl shadow-[0_10px_0_rgb(194,65,12)] hover:translate-y-1 hover:shadow-[0_5px_0_rgb(194,65,12)] transition-all uppercase tracking-tighter"
          >
            QUERO A MENTORIA AGORA
          </a>
          <p className="mt-8 text-emerald-100 font-medium flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 4.946-2.56 9.12-6.433 11.49a1 1 0 01-1.134 0C6.435 16.12 3.875 11.946 3.875 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Pagamento Seguro • R$ 29,90 • Acesso Imediato
          </p>
        </div>
      </section>

      {/* Itens do Plano */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((item, i) => (
              <div 
                key={i} 
                className="p-8 rounded-3xl border-2 border-slate-100 hover:border-emerald-200 transition-all text-center bg-slate-50/50"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-24 px-4 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-16 uppercase tracking-tighter">Quem abandonou as "canetas" e escolheu o método natural</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { 
                text: "Eu gastava R$ 900 por mês no Ozempic. Quando parava, voltava a engordar tudo. Com a mentoria, perdi 4kg em 5 dias e sinto meu metabolismo de volta.", 
                name: "Cláudia M.", 
                result: "Ex-usuária de injetáveis",
                imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
              },
              { 
                text: "Os efeitos colaterais do Mounjaro me impediam de trabalhar. O método natural salvou minha rotina e minha saúde.", 
                name: "Felipe R.", 
                result: "Perdeu 3.2kg nos primeiros 5 dias",
                imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
              },
              { 
                text: "Tinha medo do efeito sanfona. Hoje tenho suporte e sei exatamente o que fazer em casa. Melhor investimento!", 
                name: "Beatriz L.", 
                result: "Corpo firme e definido",
                imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop"
              },
            ].map((user, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
                <p className="text-slate-300 italic mb-8 leading-relaxed">"{user.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500">
                    <img src={user.imageUrl} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-xs text-emerald-400 font-black uppercase">{user.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-12 uppercase tracking-tighter">BÔNUS PARA ACELERAR SEU RESULTADO</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {BONUSES.map((bonus, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-3xl border-2 border-emerald-100 text-left relative overflow-hidden group hover:border-emerald-300 transition-colors">
                <div className="text-4xl mb-4">{bonus.icon}</div>
                <h3 className="text-xl font-black text-emerald-900 mb-2">{bonus.title}</h3>
                <p className="text-emerald-800 text-sm mb-4 leading-relaxed">{bonus.description}</p>
                <span className="text-emerald-600 uppercase text-[10px] font-black tracking-widest bg-emerald-100 px-3 py-1 rounded-full">Incluso Grátis</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final com Garantia */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden border-t-8 border-emerald-500 text-center p-10 md:p-16">
          <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">VIVA O SEU MELHOR CORPO EM 5 DIAS</h3>
          <div className="mb-10">
             <span className="text-slate-400 line-through text-lg">De R$ 197,00</span>
             <div className="flex items-center justify-center gap-2">
                <span className="text-sm font-bold text-slate-500 uppercase">Por apenas</span>
                <span className="text-6xl md:text-7xl font-black text-emerald-600 italic tracking-tighter">R$ 29,90</span>
             </div>
             <p className="text-slate-500 font-medium">Pagamento único • Sem mensalidades</p>
          </div>
          <a 
            href={CHECKOUT_URL}
            className="w-full inline-block bg-orange-500 hover:bg-orange-600 text-white text-2xl font-black py-8 px-10 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 mb-10"
          >
            QUERO A MENTORIA AGORA
          </a>
          <div className="bg-slate-50 -mx-16 -mb-16 p-10 border-t flex flex-col items-center">
            <img src="https://img.icons8.com/color/96/guarantee.png" alt="Garantia" className="w-20 mb-4" />
            <h4 className="font-bold text-slate-900">7 DIAS DE GARANTIA INCONDICIONAL</h4>
            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Se você não sentir que sua saúde e seu corpo estão mudando nos primeiros 7 dias, devolvemos 100% do seu dinheiro. Sem letras miúdas.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Profissional */}
      <footer className="bg-white border-t py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto opacity-50 text-[10px] md:text-xs text-slate-400 leading-relaxed uppercase font-bold tracking-widest">
           <p className="mb-6">ESTA PÁGINA É UM CONTEÚDO INFORMATIVO E NÃO SUBSTITUI O ACONSELHAMENTO MÉDICO. OS RESULTADOS PODEM VARIAR DE PESSOA PARA PESSOA.</p>
           <p className="mb-6">&copy; {new Date().getFullYear()} Mentoria: Emagrecimento em Casa. TODOS OS DIREITOS RESERVADOS.</p>
           <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-emerald-500">TERMOS</a>
              <a href="#" className="hover:text-emerald-500">PRIVACIDADE</a>
              <a href="#" className="hover:text-emerald-500">SUPORTE</a>
           </div>
        </div>
      </footer>

      <AICoach />
    </div>
  );
};

export default App;
