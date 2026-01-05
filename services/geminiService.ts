
import { GoogleGenAI } from "@google/genai";

export async function askCoach(question: string): Promise<string> {
  // A chave é obtida diretamente de process.env.API_KEY conforme exigência
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    return "O Coach está em manutenção técnica. Por favor, tente novamente em instantes.";
  }

  // Instância criada dentro da função para garantir o estado mais atual da chave e evitar vazamentos
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: question }] }],
      config: {
        systemInstruction: "Você é o Coach Virtual da 'Mentoria: Emagrecimento em Casa'. Sua missão é dar suporte aos alunos, incentivar a constância e tirar dúvidas sobre a metodologia de emagrecimento em 6 dias. Mantenha as respostas curtas, motivadoras e focadas em quem está sendo mentorado. O preço da mentoria é R$ 29,90. Nunca dê conselhos médicos, foque em bem-estar e execução dos exercícios em casa.",
      },
    });
    
    // Acessa .text como propriedade (não método) conforme as novas regras da SDK
    const text = response.text;
    return text || "Interessante sua dúvida! Pode me dar mais detalhes para eu te ajudar melhor?";
  } catch (error) {
    // Tratamento robusto de erro convertendo para string para evitar erros de estrutura circular no log
    console.error("Gemini SDK Error:", String(error));
    return "Estou focado em seu plano de 6 dias! Pode repetir a pergunta?";
  }
}
