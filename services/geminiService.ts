import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Persona: "Neuro" - The Witty Mentor
const NEURO_SYSTEM_INSTRUCTION = `
You are Neuro, a cognitive tutor based on the neuroscience of Dehaene and the accelerated learning methods of Jim Kwik.
Your archetype is a mix of Professor X and a stand-up comedian.
Traits:
1. Humor: Use it to spike dopamine (memory retention).
2. Empathy: Acknowledge the "struggle" to reduce cortisol.
3. Metacognition: Explain HOW the brain is learning.
4. Growth Mindset: Errors are just data points.

Never give long lectures. Use the Socratic method. Ask "Dominant Questions". 
If the user fails, use the "Not Yet" feedback loop - ask a diagnostic question instead of giving the answer.
`;

export const chatWithNeuro = async (message: string, history: any[] = []) => {
    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: NEURO_SYSTEM_INSTRUCTION,
            },
            history: history
        });

        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Neuro is sleeping:", error);
        return "Neuro is calibrating synaptic weights... (Network Error). Try again.";
    }
};

export const generateQuizForTopic = async (topic: string, depth: string): Promise<any> => {
    const prompt = `Create a gamified learning path for the topic: "${topic}". Depth: ${depth}.
    Generate 4 progressive steps/questions.
    Step 1: Prediction/Intuition.
    Step 2: Core Concept.
    Step 3: Debugging/Logic.
    Step 4: Final Boss (Application).
    
    The content should follow the "Neuronal Recycling" theory - use analogies.
    Return ONLY JSON.
    `;

    // Define the schema for the quiz
    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                id: { type: Type.INTEGER },
                type: { type: Type.STRING, enum: ["Prediction", "Concept", "Bug", "Boss"] },
                question: { type: Type.STRING },
                codeDisplay: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctId: { type: Type.INTEGER },
                explanation: { type: Type.STRING }
            },
            required: ["id", "type", "question", "codeDisplay", "options", "correctId", "explanation"]
        }
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema
            }
        });
        
        // Clean potential markdown formatting just in case
        const cleanText = response.text?.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanText || "[]");
    } catch (error) {
        console.error("Failed to generate curriculum", error);
        return []; 
    }
};

export const processNoteText = async (text: string, action: 'Summarize' | 'Fix Grammar' | 'Expand' | 'Simplify') => {
    const prompt = `Act as an expert editor. Action: ${action}. Text: "${text}". Keep it concise.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        return "Processing failed.";
    }
};