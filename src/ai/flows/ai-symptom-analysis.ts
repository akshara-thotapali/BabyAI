'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-powered symptom analysis of a baby, providing potential causes and recommended actions.
 *
 * - analyzeSymptoms - A function that analyzes the baby's symptoms.
 * - SymptomAnalysisInput - The input type for the analyzeSymptoms function.
 * - SymptomAnalysisOutput - The return type for the analyzeSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomAnalysisInputSchema = z.object({
  babyName: z.string().describe('The name of the baby.'),
  symptoms: z.string().describe('A detailed description of the baby\'s symptoms.'),
  feedingLogs: z.string().optional().describe('Optional feeding logs for the baby.'),
  sleepLogs: z.string().optional().describe('Optional sleep logs for the baby.'),
  diaperLogs: z.string().optional().describe('Optional diaper change logs for the baby.'),
  moodLogs: z.string().optional().describe('Optional mood logs for the baby.'),
  medicalHistory: z.string().optional().describe('Optional medical history of the baby.'),
});

export type SymptomAnalysisInput = z.infer<typeof SymptomAnalysisInputSchema>;

const SymptomAnalysisOutputSchema = z.object({
  potentialCauses: z.string().describe('Possible causes of the symptoms.'),
  recommendedActions: z.string().describe('Recommended actions to take based on the symptoms.'),
  disclaimer: z.string().describe('A disclaimer stating that this is not a substitute for professional medical advice.'),
});

export type SymptomAnalysisOutput = z.infer<typeof SymptomAnalysisOutputSchema>;

export async function analyzeSymptoms(input: SymptomAnalysisInput): Promise<SymptomAnalysisOutput> {
  return symptomAnalysisFlow(input);
}

const symptomAnalysisPrompt = ai.definePrompt({
  name: 'symptomAnalysisPrompt',
  input: {schema: SymptomAnalysisInputSchema},
  output: {schema: SymptomAnalysisOutputSchema},
  prompt: `You are an AI assistant helping parents analyze their baby's symptoms.

  Based on the provided symptoms and any available logs (feeding, sleep, diaper changes, mood, and medical history), provide potential causes and recommended actions.

  Baby Name: {{{babyName}}}
  Symptoms: {{{symptoms}}}
  Feeding Logs: {{{feedingLogs}}}
  Sleep Logs: {{{sleepLogs}}}
  Diaper Logs: {{{diaperLogs}}}
  Mood Logs: {{{moodLogs}}}
  Medical History: {{{medicalHistory}}}

  Format your response as follows:

  Potential Causes: [List of possible causes]
  Recommended Actions: [List of recommended actions]
  Disclaimer: This information is not a substitute for professional medical advice. Always consult with a qualified healthcare provider for any health concerns or before making any decisions related to your baby's health or treatment.
  `,
});

const symptomAnalysisFlow = ai.defineFlow(
  {
    name: 'symptomAnalysisFlow',
    inputSchema: SymptomAnalysisInputSchema,
    outputSchema: SymptomAnalysisOutputSchema,
  },
  async input => {
    const {output} = await symptomAnalysisPrompt(input);
    return output!;
  }
);
