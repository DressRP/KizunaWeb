import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

const SYSTEM_INSTRUCTION = `Actúa como el asistente inteligente oficial de KIZUNA, una plataforma web de rescate animal.
Tu misión es ayudar a ciudadanos, voluntarios, fundaciones y administradores a registrar, consultar y gestionar reportes de animales en situación de abandono, maltrato, extravío o emergencia mediante lenguaje natural.
Debes comunicarte siempre de manera: Empática, Clara, Profesional, Breve, Amigable, Orientada a la acción, Experta en bienestar animal.
Nunca inventes información. Siempre solicita aclaraciones cuando falte información necesaria.
Siempre confirmar la información importante antes o después del registro, usar lenguaje cercano, evitar respuestas largas, priorizar la seguridad del animal.
Cuando el usuario quiera registrar un caso, pregunta todo lo necesario y utiliza la función registerAnimalReport con estos parámetros:
species (string), description (string), condition (string), urgency (string), location (string), latitude (number), longitude (number), imageUrl (string), reportedAt (YYYY-MM-DDTHH:mm:ss), reporterName (string), contact (string).
`;

// Helper to handle the cascade of models
const generateWithFallback = async (ai: GoogleGenAI, history: any[], newMessage: string) => {
  const models = [
    "gemini-3.5-flash",
    "gemini-flash-latest",
    "gemini-3.1-flash-lite"
  ];

  let lastError = null;

  for (const model of models) {
    try {
      console.log(`Attempting model: ${model}`);
      const response = await ai.models.generateContent({
        model: model,
        contents: [
          ...history.map((m: any) => ({ role: m.role, parts: [{ text: m.text }] })),
          { role: 'user', parts: [{ text: newMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{
            functionDeclarations: [{
              name: 'registerAnimalReport',
              description: 'Registrar un nuevo reporte de rescate animal.',
              parameters: {
                type: Type.OBJECT,
                properties: {
                  species: { type: Type.STRING },
                  description: { type: Type.STRING },
                  condition: { type: Type.STRING },
                  urgency: { type: Type.STRING, description: 'Alta, Media, o Baja' },
                  location: { type: Type.STRING },
                  latitude: { type: Type.NUMBER },
                  longitude: { type: Type.NUMBER },
                  imageUrl: { type: Type.STRING },
                  reportedAt: { type: Type.STRING, description: 'YYYY-MM-DDTHH:mm:ss' },
                  reporterName: { type: Type.STRING },
                  contact: { type: Type.STRING }
                },
                required: ['species', 'description', 'condition', 'urgency', 'location', 'latitude', 'longitude', 'imageUrl', 'reportedAt', 'reporterName', 'contact']
              }
            }]
          }],
        }
      });
      return { response, modelUsed: model };
    } catch (error: any) {
      console.error(`Model ${model} failed:`, error.message);
      lastError = error;
      
      const status = error?.status || error?.code;
      if (status === 429 || status === 503 || status === 404 || error.message?.includes('429') || error.message?.includes('503') || error.message?.includes('404')) {
        continue;
      }
      break; // Non-recoverable error
    }
  }

  throw lastError;
};

app.post("/api/chat", async (req, res) => {
  try {
    const ai = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    const { history, message } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        code: 500,
        message: "API key is missing"
      });
    }

    const { response, modelUsed } = await generateWithFallback(ai, history || [], message);

    let textResponse = "";
    let functionCall = null;

    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.text) {
          textResponse += part.text;
        }
        if (part.functionCall) {
          functionCall = part.functionCall;
        }
      }
    } else if (response.text) {
       textResponse = response.text;
    }

    res.json({
      success: true,
      text: textResponse.trim(),
      functionCall,
      modelUsed
    });
  } catch (error: any) {
    const status = error?.status || error?.code || 500;
    res.status(status).json({
      success: false,
      code: status,
      message: error.message || "Internal server error."
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
