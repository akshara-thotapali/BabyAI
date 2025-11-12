'use server';

/**
 * @fileOverview A flow for generating personalized routine suggestions for parents based on their baby's data.
 *
 * - personalizedRoutineSuggestions - A function that generates personalized routine suggestions.
 * - PersonalizedRoutineSuggestionsInput - The input type for the personalizedRoutineSuggestions function.
 * - PersonalizedRoutineSuggestionsOutput - The return type for the personalizedRoutineSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const PersonalizedRoutineSuggestionsInputSchema = z.object({
  babyName: z.string().describe("The baby's name."),
  babyAgeMonths: z.number().describe('The age of the baby in months.'),
  feedingLogs: z.string().describe('JSON string of feeding logs data.'),
  sleepLogs: z.string().describe('JSON string of sleep logs data.'),
  diaperChangeLogs: z.string().describe('JSON string of diaper change logs data.'),
  developmentalStage: z.string().describe('Description of the baby developmental stage.'),
});
export type PersonalizedRoutineSuggestionsInput = z.infer<typeof PersonalizedRoutineSuggestionsInputSchema>;

const PersonalizedRoutineSuggestionsOutputSchema = z.object({
  routineSuggestions: z.string().describe('Personalized routine suggestions for the baby.'),
});
export type PersonalizedRoutineSuggestionsOutput = z.infer<typeof PersonalizedRoutineSuggestionsOutputSchema>;

export async function personalizedRoutineSuggestions(input: PersonalizedRoutineSuggestionsInput): Promise<PersonalizedRoutineSuggestionsOutput> {
  return personalizedRoutineSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRoutineSuggestionsPrompt',
  model: googleAI('gemini-1.5-flash'),
  input: {schema: PersonalizedRoutineSuggestionsInputSchema},
  output: {schema: PersonalizedRoutineSuggestionsOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized routine suggestions for parents based on their baby's data.

  Consider the following information about the baby:
  - Baby Name: {{{babyName}}}
  - Baby Age (months): {{{babyAgeMonths}}}
  - Feeding Logs: {{{feedingLogs}}}
  - Sleep Logs: {{{sleepLogs}}}
  - Diaper Change Logs: {{{diaperChangeLogs}}}
  - Developmental Stage: {{{developmentalStage}}}

  Based on this information, generate personalized routine suggestions for the baby, including feeding times, sleep schedules, and other relevant activities. Provide clear and actionable advice that parents can easily follow.

  Return the routine suggestions as a string.
  `,
});

const personalizedRoutineSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedRoutineSuggestionsFlow',
    inputSchema: PersonalizedRoutineSuggestionsInputSchema,
    outputSchema: PersonalizedRoutineSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
