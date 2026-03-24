import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '../.env' }); // Assuming .env is at the root since .env.example was there

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/mentor', async (req, res) => {
  const { code, error, context } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are CodeBuddy, a friendly AI coding mentor. 
      The user is working on: ${context}.
      Their current code is: \`\`\`${code}\`\`\`
      They encountered this error: ${error}.
      
      Provide a friendly, encouraging, and clear explanation of what went wrong. 
      Don't just give the answer; guide them to understand the concept. 
      Use emojis and a helpful tone.`,
    });
    res.json({ text: response.text });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Oops! I'm having a bit of trouble connecting to my brain. Try checking your syntax or logic again!" });
  }
});

app.post('/api/lesson', async (req, res) => {
  const { topic } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain the coding concept of "${topic}" in a way that is easy for a beginner to understand. 
      Use a real-world analogy and keep it concise.`,
    });
    res.json({ text: response.text });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "I'm sorry, I couldn't generate an explanation right now. Let's try again in a bit!" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
