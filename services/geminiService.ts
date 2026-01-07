
import { GoogleGenAI } from "@google/genai";

export async function askCoach(question: string): Promise<string> {
  // Acesso direto ao process.env.API_KEY injetado pelo ambiente
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey === "undefined" || apiKey === "") {
    console.warn("API Key não detectada no ambiente.");
    return "Olá! Sou seu Coach de Emagrecimento. Para dúvidas sobre o plano de 5 dias ou como realizar os exercícios em casa, estou à disposição! (Nota: O serviço de IA requer configuração de chave de API no servidor).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: question }] }],
      config: {
        systemInstruction: "Você é o Coach Virtual da 'Mentoria: Emagrecimento em Casa'. Atue como um especialista em vendas diretas e fitness. Sua missão é dar suporte, motivar os alunos e tirar dúvidas sobre a metodologia de emagrecimento rápido (3kg em 5 dias). Respostas curtas, incisivas e amigáveis. Valor da mentoria: R$ 29,90. Foco total em exercícios domésticos e bem-estar.",
      },
    });
    
    return response.text || "Ótima pergunta! O segredo do nosso método é a constância. Como posso te ajudar a manter o foco hoje?";
  } catch (error) {
    console.error("Erro no Coach AI:", String(error));
    return "Estou aqui para te ajudar a vencer o desafio de 5 dias! Pode reformular sua dúvida?";
  }
}
