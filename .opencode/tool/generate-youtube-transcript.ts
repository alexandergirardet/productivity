import { tool } from "@opencode-ai/plugin";
import {GoogleGenAI } from '@google/genai';

const MODEL = 'gemini-2.0-flash-001';

export default tool({
  description:
    "Run a search query to search the internet for results. Use this to look up latest information or find documentation.",
  args: {
    videoUrl: tool.schema.string().describe("video url"),
    prompt: tool.schema.string().describe("prompt").default("Can you transcribe the following video in full detail?"),
    },
  execute: async (args) => {
    try {
        return await generateYoutubeTranscript(args.videoUrl, args.prompt);
    } catch (error) {
        console.error(error);
        return `Error generating transcript for ${args.videoUrl} with error: ${error}`;
    }
},
});




async function generateYoutubeTranscript(videoUrl: string, prompt: string) {
    try {
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

    const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});
    console.log("AI: ", ai);
        const result = await ai.models.generateContent({
            model: MODEL,
            contents: [prompt, {
            fileData: {
                fileUri: videoUrl,
            },
            },
        ],
        });

        if (!result?.text) {
        return 'No response from the model';
            }

            return result.text;
        } catch (error) {
            console.error(error);
            return `Error generating transcript for ${videoUrl} with error: ${error}`;
        }
    }