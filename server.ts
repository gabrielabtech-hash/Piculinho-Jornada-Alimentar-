import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client on server-side only
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("⚠️ Warning: GEMINI_API_KEY is not set in environment variables! AI recommendations will run on fallback mock simulation mode.");
}

// REST API for Gemini-backed ABA food selectivity suggestions
app.post('/api/gemini/suggest', async (req, res) => {
  const { childProfile, targetFood, currentLevel } = req.body;

  if (!childProfile) {
    return res.status(400).json({ error: 'Falta o perfil da criança para gerar as recomendações.' });
  }

  // Fallback mock recommendation if API key is not active
  const fallbackResponse = {
    advice: `Foque no pareamento de cores com o personagem ${childProfile.favoriteTheme || 'Dinossauros'}. 
Tente colocar pequenas frações de ${targetFood || 'alimento'} no prato ao lado de adesivos fofos, realizando aproximações muito graduais. 
Dica sensorial: Essa criança possui sensibilidade a [${childProfile.sensorySensitivities?.join(', ') || 'Sem sensibilidades relatadas'}]. Evite forçá-la a engolir; comemore o olhar e o toque suave!`,
    recipeSuggestion: `Muffin de ${targetFood || 'Fruta'} Mágico com textura lisa, para morder de forma divertida.`,
    sensoryTips: `Tente amornar ligeiramente o alimento para destacar aromas suaves, simulando o ambiente preferido da fazendinha ou carros.`
  };

  if (!ai) {
    return res.json({
      success: true,
      mode: 'mock_fallback',
      ...fallbackResponse
    });
  }

  try {
    const prompt = `
Você é uma inteligência artificial especialista em Autismo infantil, ABA (Análise do Comportamento Aplicada), VB-MAPP e Seletividade Alimentar para crianças de 2 anos.
Um usuário deseja receber orientações de exposição gradativa sem pressão emocional para a seguinte criança:
- Nome: ${childProfile.name}
- Idade: ${childProfile.ageYears} anos e ${childProfile.ageMonths} meses
- Sensibilidades Sensoriais: ${childProfile.sensorySensitivities?.join(', ') || 'Nenhuma'}
- Tema favorito de interesse restrito: ${childProfile.favoriteTheme}
- Alimentos aceitos: ${childProfile.acceptedFoods?.join(', ') || 'Nenhum'}
- Alimento alvo para introdução imediata: ${targetFood || 'Novo alimento saudável'}
- Nível de tolerância atual com o alimento alvo (Escala 1 a 9): Nível ${currentLevel || 1}

Gere uma orientação estruturada em Português do Brasil de forma extremamente amigável, livre de jargões técnicos áridos, direcionada para a MÃE da criança. Forneça:
1. Uma estratégia lúdica baseada em ABA para avançar de forma segura do nível ${currentLevel || 1} para o próximo nível com base no interesse favorito deles: ${childProfile.favoriteTheme}.
2. Uma dica especial para contornar as sensibilidades sensoriais apresentadas (${childProfile.sensorySensitivities?.join(', ') || 'Texturas ou cheiros'}).
3. Uma sugestão de receita adaptada ou apresentação de prato lúdico para aproximar este alimento de forma não-invasiva.

Gere a resposta em formato JSON contendo os seguintes campos exatamente:
- "advice": Texto contendo orientações gerais para a mãe com base em ABA e VB-MAPP.
- "recipeSuggestion": Uma sugestão de mini receita ou apresentação física do alimento relacionada ao tema favorito.
- "sensoryTips": Dicas claras para confortar a sensibilidade da criança específica.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['advice', 'recipeSuggestion', 'sensoryTips'],
          properties: {
            advice: { type: Type.STRING, description: 'Estratégia ABA lúdica para a mãe para o próximo nível.' },
            recipeSuggestion: { type: Type.STRING, description: 'Sugestão de receita personalizada adaptada focando o tema favorito.' },
            sensoryTips: { type: Type.STRING, description: 'Dica sensorial para mitigar as sensibilidades reportadas.' }
          }
        }
      }
    });

    const resultText = response.text || '';
    const parsedResult = JSON.parse(resultText.trim());

    return res.json({
      success: true,
      mode: 'live_gemini',
      ...parsedResult
    });

  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    return res.json({
      success: true,
      mode: 'error_fallback',
      errorDetails: error.message,
      ...fallbackResponse
    });
  }
});

// Serve health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Piculinho API Server' });
});

// Vite middleware flow for Hot Reload / Production Static Server
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Piculinho Server running on http://0.0.0.0:${PORT}`);
  });
};

startServer();
