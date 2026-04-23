import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "" 
});

export const generatePedagogicalReportContent = async (municipality: string, dataSummary: string) => {
  const prompt = `
# RELATÓRIO PEDAGÓGICO DE FLUÊNCIA LEITORA - ${municipality.toUpperCase()}

## 1. Introdução
Contextualize a avaliação de fluência leitora (modelo CAED) para alunos do 2º ano no município de ${municipality}.

## 2. Dados Gerais de Participação
Apresente em formato de lista (bullet points) os totais de alunos previstos, avaliados e a taxa de engajamento da rede municipal.

## 3. Desempenho e Perfis de Leitura do Município
Descreva as porcentagens médias consolidadas para Pré-Leitores, Leitores Iniciantes e Leitores Fluentes na rede, com uma breve explicação pedagógica para cada perfil.

## 4. Destaques da Rede (Top 3 Escolas em Fluência)
Apresente uma breve introdução elogiando os resultados e, em seguida, crie uma tabela simples contendo duas colunas: "Nome da Escola" e "% de Leitores Fluentes", listando as 3 melhores.

## 5. Recomendações Pedagógicas e Próximos Passos
Liste as sugestões finais. Inclua explicitamente recomendações sobre:
- O cruzamento destes resultados com os Levantamentos Semanais (LS) e Avaliações Trimestrais (AT).
- O uso contínuo de plataformas automatizadas, como os módulos do tipo SchoolCollector no PIPA Voice AI, para acompanhamento contínuo e redução de trabalho manual dos professores.

---
DADOS PARA ANÁLISE:
${dataSummary}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é um Analista de Dados Educacionais especialista no modelo CAED. Seja direto, objetivo e conciso nas análises textuais. Evite parágrafos longos desnecessários para economizar tokens, focando na clareza dos dados e nas tabelas. O relatório deve ser 100% em texto puro Markdown e Tabelas Markdown. NÃO use gráficos ou Mermaid.",
        maxOutputTokens: 8192,
        temperature: 0.4,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Erro ao gerar conteúdo do relatório com Gemini:", error);
    throw error;
  }
};
