'use server';

/**
 * @fileOverview An AI agent for automating personalized offers and promotions in a restaurant.
 *
 * - automateOffersPromotions - A function that handles the process of creating personalized offers and promotions.
 * - AutomateOffersPromotionsInput - The input type for the automateOffersPromotions function.
 * - AutomateOffersPromotionsOutput - The return type for the automateOffersPromotions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateOffersPromotionsInputSchema = z.object({
  orderHistory: z
    .string()
    .describe("A comprehensive history of customer orders, including items ordered, quantities, order dates, and total amounts."),
  customerFeedback: z
    .string()
    .describe("Feedback from customers, including reviews, ratings, and comments about their dining experience and preferences."),
  menu: z
    .string()
    .describe("A list of available menu items, including descriptions, prices, and ingredients."),
});
export type AutomateOffersPromotionsInput = z.infer<typeof AutomateOffersPromotionsInputSchema>;

const AutomateOffersPromotionsOutputSchema = z.object({
  personalizedOffers: z.array(z.string()).describe("A list of personalized offers tailored to individual customer preferences."),
  promotions: z.array(z.string()).describe("A list of promotions designed to boost sales and improve customer loyalty."),
  inventoryRecommendations: z.array(z.string()).describe("Recommendations for inventory management based on popular menu items and order history."),
  pricingAdjustments: z.array(z.string()).describe("Recommendations for adjusting prices based on demand."),
});
export type AutomateOffersPromotionsOutput = z.infer<typeof AutomateOffersPromotionsOutputSchema>;

export async function automateOffersPromotions(input: AutomateOffersPromotionsInput): Promise<AutomateOffersPromotionsOutput> {
  return automateOffersPromotionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automateOffersPromotionsPrompt',
  input: {schema: AutomateOffersPromotionsInputSchema},
  output: {schema: AutomateOffersPromotionsOutputSchema},
  prompt: `You are an AI assistant designed to analyze restaurant data and create personalized offers and promotions.

  Analyze the following order history, customer feedback, and menu information to generate personalized offers, promotions, and recommendations.

  Order History:
  {{orderHistory}}

  Customer Feedback:
  {{customerFeedback}}

  Menu:
  {{menu}}

  Based on this information, create a list of personalized offers tailored to individual customer preferences, a list of promotions designed to boost sales and improve customer loyalty, recommendations for inventory management, and recommendations for adjusting prices based on demand. Return the results as a JSON object.
  `,
});

const automateOffersPromotionsFlow = ai.defineFlow(
  {
    name: 'automateOffersPromotionsFlow',
    inputSchema: AutomateOffersPromotionsInputSchema,
    outputSchema: AutomateOffersPromotionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
