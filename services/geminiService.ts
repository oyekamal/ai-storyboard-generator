
import { GoogleGenAI, Type, GenerateContentResponse, Chat } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface Character {
    name: string;
    description: string;
}

export interface Scene {
    sceneNumber: number;
    description: string;
    imagePrompt: string;
}

export interface ScriptAnalysis {
    characters: Character[];
    scenes: Scene[];
}


export const generateScenePrompts = async (script: string): Promise<ScriptAnalysis> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `First, identify the main characters in the following script and provide a brief, consistent visual description for each one to be used in image generation prompts.
Then, analyze the script and break it down into distinct visual scenes. For each scene, provide the original script text for that part and a detailed, visually descriptive prompt suitable for an image generation AI. It is crucial to incorporate the character descriptions you generated previously into each relevant scene's image prompt to ensure character consistency across all images. The prompt should capture the setting, characters, actions, and mood.

Script:
---
${script}
---
`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        characters: {
                            type: Type.ARRAY,
                            description: "List of main characters and their visual descriptions.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING, description: "The name of the character." },
                                    description: { type: Type.STRING, description: "A detailed visual description of the character for consistency." }
                                },
                                required: ["name", "description"]
                            }
                        },
                        scenes: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    sceneNumber: { type: Type.INTEGER, description: "The sequential number of the scene." },
                                    description: { type: Type.STRING, description: "The original script text for this scene." },
                                    imagePrompt: { type: Type.STRING, description: "A detailed visual prompt for an image generation model, including character descriptions for consistency." },
                                },
                                required: ["sceneNumber", "description", "imagePrompt"],
                            },
                        },
                    },
                    required: ["characters", "scenes"]
                },
            },
        });
        
        const jsonResponse = JSON.parse(response.text);
        return {
            characters: jsonResponse.characters || [],
            scenes: jsonResponse.scenes || []
        };

    } catch (error) {
        console.error("Error generating scene prompts:", error);
        throw new Error("Failed to parse the script. Please check the script format and try again.");
    }
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `vibrant anime style, detailed comic book art, consistent character design, ${prompt}, high detail`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        throw new Error("No image was generated.");

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image for the prompt.");
    }
};

export const createChat = (): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a creative assistant for a filmmaker. Help with script ideas, character development, and visual concepts. Be concise and inspiring.',
        }
    });
};