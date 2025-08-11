'use server';

/**
 * @fileOverview An AI agent that provides cultural context and serving suggestions for Nigerian ingredients.
 *
 * - getIngredientTooltip - A function that generates a tooltip for a given ingredient.
 * - IngredientTooltipInput - The input type for the getIngredientTooltip function.
 * - IngredientTooltipOutput - The return type for the getIngredientTooltip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IngredientTooltipInputSchema = z.object({
  ingredientName: z
    .string()
    .describe('The name of the Nigerian ingredient.'),
});
export type IngredientTooltipInput = z.infer<typeof IngredientTooltipInputSchema>;

const IngredientTooltipOutputSchema = z.object({
  culturalContext: z.string().describe('Additional cultural context for the ingredient.'),
  servingSuggestions: z.string().describe('Serving suggestions for the ingredient.'),
});
export type IngredientTooltipOutput = z.infer<typeof IngredientTooltipOutputSchema>;

export async function getIngredientTooltip(input: IngredientTooltipInput): Promise<IngredientTooltipOutput> {
  return ingredientTooltipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ingredientTooltipPrompt',
  input: {schema: IngredientTooltipInputSchema},
  output: {schema: IngredientTooltipOutputSchema},
  prompt: `You are an expert on Nigerian cuisine and culture.

  The user is asking for information about the ingredient "{{ingredientName}}".

  Provide a tooltip with two sections:

  1.  culturalContext: Provide a brief overview of the ingredient's cultural significance in Nigeria.
  2.  servingSuggestions: Suggest ways to prepare and serve the ingredient in traditional Nigerian dishes.
  `,
});

const ingredientTooltipFlow = ai.defineFlow(
  {
    name: 'ingredientTooltipFlow',
    inputSchema: IngredientTooltipInputSchema,
    outputSchema: IngredientTooltipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
