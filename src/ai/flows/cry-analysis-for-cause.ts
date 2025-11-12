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
      'An audio clip of a baby crying, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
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
  prompt: `You are an expert in analyzing baby cries to determine their likely cause.

You will be provided with an audio clip of a baby crying. Analyze the audio and determine the most likely cause of the cry.
Possible causes include hunger, discomfort, sleepiness, or a need for attention. Provide a confidence score (0-1) indicating the certainty of your analysis.

Audio: {{media url=audioDataUri}}

Respond with the likely cause and the confidence score.  Use JSON format.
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
