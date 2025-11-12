'use server';
/**
 * @fileOverview Baby Cry Analysis AI agent.
 *
 * - analyzeCry - A function that handles the cry analysis process.
 * - CryAnalysisInput - The input type for the analyzeCry function.
 * - CryAnalysisOutput - The return type for the analyzeCry function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'zod';

const CryAnalysisInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio clip of a baby crying, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." 
    ),
});
export type CryAnalysisInput = z.infer<typeof CryAnalysisInputSchema>;

const CryAnalysisOutputSchema = z.object({
  likelyCause: z.string().describe('The likely cause of the baby\'s cry (e.g., hunger, discomfort, sleepiness).'),
  confidence: z.number().describe('A confidence score (0-1) indicating the certainty of the analysis.'),
});
export type CryAnalysisOutput = z.infer<typeof CryAnalysisOutputSchema>;

export async function analyzeCry(input: CryAnalysisInput): Promise<CryAnalysisOutput> {
  return analyzeCryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cryAnalysisPrompt',
  model: googleAI('gemini-1.5-flash'),
  input: {schema: CryAnalysisInputSchema},
  output: {schema: CryAnalysisOutputSchema},
  prompt: `You are an expert pediatrician specializing in infant vocalizations. Your task is to analyze an audio recording of a baby's cry and determine its likely cause.

Analyze the provided audio clip by considering its acoustic properties: pitch, intensity, rhythm, and any other distinguishing features.

Based on your analysis, identify the most probable reason for the cry from the following categories:
- **Hunger:** Typically rhythmic, repetitive, and may start with a low-pitched sound that builds in intensity.
- **Discomfort:** Often whiny, nasal, and continuous. It can be caused by a wet diaper, being too hot/cold, or restrictive clothing.
- **Sleepiness:** A tired cry is usually accompanied by other signs like yawning or eye-rubbing. It can be a low-energy, fussy, or whining sound.
- **Need for Attention:** A cry that starts and stops, often with pauses to see if someone is responding.
- **Pain:** A sudden, high-pitched, and piercing shriek, followed by a long pause and then a flat, wailing cry.

Audio to analyze:
{{media url=audioDataUri}}

Respond in a valid JSON format with your analysis, including the likely cause and a confidence score (from 0 to 1) representing your certainty.
`,
});

const analyzeCryFlow = ai.defineFlow(
  {
    name: 'analyzeCryFlow',
    inputSchema: CryAnalysisInputSchema,
    outputSchema: CryAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
