'use server';

/**
 * @fileOverview A flow to generate a birthday wish for Mehvish using AI.
 *
 * - generateBirthdayWish - A function that generates a birthday wish.
 * - GenerateBirthdayWishInput - The input type for the generateBirthdayWish function.
 * - GenerateBirthdayWishOutput - The return type for the generateBirthdayWish function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBirthdayWishInputSchema = z.object({
  userName: z.string().describe('The name of the user sending the wish.'),
  userInput: z.string().describe('The user input for generating the birthday wish.'),
  useEmojis: z.boolean().default(true).describe('Whether to use emojis in the wish.'),
});
export type GenerateBirthdayWishInput = z.infer<
  typeof GenerateBirthdayWishInputSchema
>;

const GenerateBirthdayWishOutputSchema = z.object({
  birthdayWish: z.string().describe('The generated birthday wish for Mehvish.'),
});
export type GenerateBirthdayWishOutput = z.infer<
  typeof GenerateBirthdayWishOutputSchema
>;

export async function generateBirthdayWish(
  input: GenerateBirthdayWishInput
): Promise<GenerateBirthdayWishOutput> {
  return generateBirthdayWishFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBirthdayWishPrompt',
  input: {schema: GenerateBirthdayWishInputSchema},
  output: {schema: GenerateBirthdayWishOutputSchema},
  prompt: `You are a helpful AI assistant tasked with generating a heartfelt birthday wish for Mehvish.

  Consider the following information provided by the user:
  - User Name: {{{userName}}}
  - User Input: {{{userInput}}}

  Generate a short, friendly, and cheerful birthday wish for Mehvish.  If useEmojis is true, then please include relevant emojis.  If useEmojis is false, then do not include emojis.
  The birthday wish should be no more than 50 words.
  `,
});

const generateBirthdayWishFlow = ai.defineFlow(
  {
    name: 'generateBirthdayWishFlow',
    inputSchema: GenerateBirthdayWishInputSchema,
    outputSchema: GenerateBirthdayWishOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
