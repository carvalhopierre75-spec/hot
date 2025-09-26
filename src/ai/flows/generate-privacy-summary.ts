'use server';

/**
 * @fileOverview Generates a short 'Privacy & Safety' summary based on a full privacy policy.
 *
 * - generatePrivacySummary - A function that generates the privacy summary.
 * - GeneratePrivacySummaryInput - The input type for the generatePrivacySummary function.
 * - GeneratePrivacySummaryOutput - The return type for the generatePrivacySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePrivacySummaryInputSchema = z.object({
  fullPrivacyPolicy: z
    .string()
    .describe('The complete privacy policy text to summarize.'),
});
export type GeneratePrivacySummaryInput = z.infer<
  typeof GeneratePrivacySummaryInputSchema
>;

const GeneratePrivacySummaryOutputSchema = z.object({
  privacySummary: z
    .string()
    .describe('A short summary of the privacy policy.'),
});
export type GeneratePrivacySummaryOutput = z.infer<
  typeof GeneratePrivacySummaryOutputSchema
>;

export async function generatePrivacySummary(
  input: GeneratePrivacySummaryInput
): Promise<GeneratePrivacySummaryOutput> {
  return generatePrivacySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePrivacySummaryPrompt',
  input: {schema: GeneratePrivacySummaryInputSchema},
  output: {schema: GeneratePrivacySummaryOutputSchema},
  prompt: `You are an expert at summarizing privacy policies into short, easy-to-understand summaries.  Take the following privacy policy and create a summary that is no more than 4 sentences long.

Privacy Policy: {{{fullPrivacyPolicy}}}`,
});

const generatePrivacySummaryFlow = ai.defineFlow(
  {
    name: 'generatePrivacySummaryFlow',
    inputSchema: GeneratePrivacySummaryInputSchema,
    outputSchema: GeneratePrivacySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
