'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting menu updates based on customer feedback and food trends.
 *
 * The flow takes customer feedback and current food trends as input and uses a language model to generate suggestions for menu updates.
 * It exports:
 *   - `suggestMenuUpdates`: The main function to trigger the menu update suggestion flow.
 *   - `SuggestMenuUpdatesInput`: The TypeScript type for the input to the flow.
 *   - `SuggestMenuUpdatesOutput`: The TypeScript type for the output of the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMenuUpdatesInputSchema = z.object({
  customerFeedback: z
    .string()
    .describe('Customer feedback about the current menu.'),
  foodTrends: z.string().describe('Current food trends.'),
});
export type SuggestMenuUpdatesInput = z.infer<typeof SuggestMenuUpdatesInputSchema>;

const SuggestMenuUpdatesOutputSchema = z.object({
  menuSuggestions: z
    .string()
    .describe('AI-powered suggestions for menu updates.'),
});
export type SuggestMenuUpdatesOutput = z.infer<typeof SuggestMenuUpdatesOutputSchema>;

export async function suggestMenuUpdates(
  input: SuggestMenuUpdatesInput
): Promise<SuggestMenuUpdatesOutput> {
  return suggestMenuUpdatesFlow(input);
}

const suggestMenuUpdatesPrompt = ai.definePrompt({
  name: 'suggestMenuUpdatesPrompt',
  input: {schema: SuggestMenuUpdatesInputSchema},
  output: {schema: SuggestMenuUpdatesOutputSchema},
  prompt: `You are an AI assistant designed to help restaurant owners improve their menu.  Consider customer feedback and current food trends to make intelligent suggestions for menu updates.

Customer Feedback: {{{customerFeedback}}}

Current Food Trends: {{{foodTrends}}}

Based on this information, provide specific and actionable suggestions for the restaurant menu.`,
});

const suggestMenuUpdatesFlow = ai.defineFlow(
  {
    name: 'suggestMenuUpdatesFlow',
    inputSchema: SuggestMenuUpdatesInputSchema,
    outputSchema: SuggestMenuUpdatesOutputSchema,
  },
  async input => {
    const {output} = await suggestMenuUpdatesPrompt(input);
    return output!;
  }
);
