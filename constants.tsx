
import React from 'react';
import { VSLBlock, Bonus, FAQItem } from './types';

export const VSL_SCRIPT: VSLBlock[] = [
  {
    title: "Bloco 1: Abertura e Identificação (0:00 - 1:30)",
    duration: "1:30",
    content: "Oi, tudo bem? Deixa eu te fazer uma pergunta rápida: você já se sentiu sem fôlego só de subir um lance de escadas? Ou talvez tenha evitado olhar no espelho porque não se sente mais confortável com a roupa que antes caía bem? Se você sente que seu corpo não é mais o mesmo e que a rotina está engolindo sua saúde, saiba que você não está sozinho. Eu sei exatamente como é querer mudar, mas se sentir perdido diante de tantas dietas malucas e academias lotadas."
  },
  {
    title: "Bloco 2: Agitação das Dores (1:30 - 3:00)",
    duration: "1:30",
    content: "A verdade é que a maioria das pessoas desiste de emagrecer por três motivos: falta de tempo, falta de dinheiro e a solidão de tentar fazer tudo sozinho. Você já comprou cursos ou livros que ficaram pegando poeira digital? Isso acontece porque faltava um método mentorado, algo que te pegasse pela mão. No fim do dia, quem tem 2 horas livres para academia? Quase ninguém. E é por isso que você acaba ficando no mesmo lugar, ano após ano."
  },
  {
    title: "Bloco 3: A Solução (3:00 - 4:30)",
    duration: "1:30",
    content: "Mas e se eu te dissesse que o segredo para queimar gordura não está em passar horas na esteira, mas sim em uma mentoria com movimentos curtos, intensos e seguros que você pode fazer na sala da sua casa? Apresento a você a 'Mentoria: Emagrecimento em Casa'. Um programa de acompanhamento prático focado em resultados rápidos de 5 dias, projetado para quem quer resultados reais sem depender de aparelhos ou de sair de casa."
  },
  {
    title: "Bloco 4: Como Funciona & Benefícios (4:30 - 6:00)",
    duration: "1:30",
    content: "O método é simples: eu vou te guiar através de exercícios que usam apenas o peso do seu próprio corpo. Diferente de um livro comum, aqui você tem um cronograma de evolução. Você vai aprender a acelerar seu metabolismo mesmo em repouso. São sequências de 15 a 20 minutos que você encaixa entre uma tarefa e outra. É uma mentoria direta ao ponto, sustentável e focada na sua constância."
  },
  {
    title: "Bloco 5: Para Quem é (e quem não é) (6:00 - 7:30)",
    duration: "1:30",
    content: "Essa mentoria é para você que é ocupado, para você que quer retomar a autoestima e para você que busca um mentor no seu processo de saúde. Não é para quem procura milagres ou resultados sem esforço. É para quem está disposto a dedicar 20 minutos por dia seguindo o meu passo a passo."
  },
  {
    title: "Bloco 6: Oferta e CTA Final (7:30 - 10:00)",
    duration: "2:30",
    content: "Hoje, você tem a chance de entrar para essa mentoria completa, com acesso ao método de choque para os primeiros 5 dias e aos bônus exclusivos, por um investimento menor que um lanche. Por apenas R$ 29,90. É o preço da sua transformação mentorada. E para sua total segurança, eu te dou 7 dias de garantia. Se não sentir que a mentoria é para você, eu devolvo o valor integral. Clique no botão abaixo e garanta sua vaga agora."
  }
];

export const BONUSES: Bonus[] = [
  {
    title: "Plano Alimentar de Apoio",
    description: "Um guia de nutrição focado em acelerar os primeiros 5 dias de queima.",
    value: "R$ 47,00",
    icon: "🍎"
  },
  {
    title: "Módulo de Flexibilidade",
    description: "Recuperação muscular para você se sentir disposto todos os dias.",
    value: "R$ 27,00",
    icon: "🧘"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "O pagamento é seguro?",
    answer: "Sim, utilizamos criptografia de ponta a ponta e processamento através das maiores plataformas do Brasil."
  },
  {
    question: "Como recebo o acesso à mentoria?",
    answer: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com os dados de acesso ao portal da mentoria com todo o material guiado."
  },
  {
    question: "Terei suporte durante o processo?",
    answer: "Sim! Nossa mentoria inclui suporte personal direto para tirar suas dúvidas sobre o método e os movimentos."
  },
  {
    question: "Preciso de muito espaço em casa?",
    answer: "Não. A mentoria foi desenhada para que você possa treinar até mesmo em pequenos espaços, como ao lado da sua cama ou na sala."
  },
  {
    question: "Posso acessar pelo celular?",
    answer: "Sim, a mentoria é 100% responsiva. Você pode seguir os treinos pelo celular, tablet ou computador, onde e quando quiser."
  }
];
