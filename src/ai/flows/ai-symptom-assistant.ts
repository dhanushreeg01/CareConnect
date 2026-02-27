'use server';
/**
 * @fileOverview An AI chatbot for preliminary symptom assessments and general health recommendations.
 *
 * - aiSymptomAssistant - A function that handles the symptom assessment process.
 * - AiSymptomAssistantInput - The input type for the aiSymptomAssistant function.
 * - AiSymptomAssistantOutput - The return type for the aiSymptomAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSymptomAssistantInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the patient\u0027s symptoms.'),
});
export type AiSymptomAssistantInput = z.infer<
  typeof AiSymptomAssistantInputSchema
>;

const AiSymptomAssistantOutputSchema = z.object({
  preliminaryAssessment: z
    .string()
    .describe(
      'A preliminary assessment based on the symptoms provided, without making a definitive diagnosis.'
    ),
  generalRecommendations: z
    .string()
    .describe(
      'General health recommendations and advice on appropriate next steps, such as consulting a doctor or specialist.'
    ),
});
export type AiSymptomAssistantOutput = z.infer<
  typeof AiSymptomAssistantOutputSchema
>;

export async function aiSymptomAssistant(
  input: AiSymptomAssistantInput
): Promise<AiSymptomAssistantOutput> {
  return aiSymptomAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomAssistantPrompt',
  input: {schema: AiSymptomAssistantInputSchema},
  output: {schema: AiSymptomAssistantOutputSchema},
  prompt: `You are an AI Symptom Assistant. Your role is to provide preliminary assessments and general health recommendations based on patient-described symptoms. You must not make definitive diagnoses or replace professional medical advice.

Based on the following symptoms, provide a preliminary assessment and general recommendations. Focus on guiding the patient to appropriate care without diagnosing specific conditions.

Symptoms: {{{symptoms}}}`,
});

const aiSymptomAssistantFlow = ai.defineFlow(
  {
    name: 'aiSymptomAssistantFlow',
    inputSchema: AiSymptomAssistantInputSchema,
    outputSchema: AiSymptomAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
