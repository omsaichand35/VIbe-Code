'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating ASCII art from text.
 *
 * The flow takes text and a style as input and returns the generated ASCII art.
 * It exports the GenerateAsciiArtInput, GenerateAsciiArtOutput types, and the generateAsciiArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAsciiArtInputSchema = z.object({
  text: z.string().describe('The text to convert to ASCII art.'),
  style: z
    .enum(['standard', 'block', 'banner'] as const)
    .default('standard')
    .describe('The style of ASCII art to generate.'),
});
export type GenerateAsciiArtInput = z.infer<typeof GenerateAsciiArtInputSchema>;

const GenerateAsciiArtOutputSchema = z.object({
  asciiArt: z.string().describe('The generated ASCII art.'),
});
export type GenerateAsciiArtOutput = z.infer<typeof GenerateAsciiArtOutputSchema>;

export async function generateAsciiArt(
  input: GenerateAsciiArtInput
): Promise<GenerateAsciiArtOutput> {
  return generateAsciiArtFlow(input);
}

const asciiArtPrompt = ai.definePrompt({
  name: 'asciiArtPrompt',
  input: {schema: GenerateAsciiArtInputSchema},
  output: {schema: GenerateAsciiArtOutputSchema},
  prompt: `You are an ASCII art generator. Convert the given text into ASCII art using the specified style.

Text: {{{text}}}
Style: {{{style}}}

Make sure to generate the ASCII art that represents the text in the given style.
`, // Corrected prompt to ensure proper formatting
});

const generateAsciiArtFlow = ai.defineFlow(
  {
    name: 'generateAsciiArtFlow',
    inputSchema: GenerateAsciiArtInputSchema,
    outputSchema: GenerateAsciiArtOutputSchema,
  },
  async input => {
    const {output} = await asciiArtPrompt(input);
    return output!;
  }
);
