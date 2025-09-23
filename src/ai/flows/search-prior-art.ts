'use server';

/**
 * @fileOverview A prior art search AI agent.
 *
 * - searchPriorArt - A function that handles the prior art search process.
 * - SearchPriorArtInput - The input type for the searchPriorArt function.
 * - SearchPriorArtOutput - The return type for the searchPriorArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchPriorArtInputSchema = z.object({
  patentDescription: z
    .string()
    .describe('The description of the patent application.'),
});
export type SearchPriorArtInput = z.infer<typeof SearchPriorArtInputSchema>;

const SearchPriorArtOutputSchema = z.object({
  priorArtList: z
    .array(z.string())
    .describe('A list of existing patents with similar attributes.'),
});
export type SearchPriorArtOutput = z.infer<typeof SearchPriorArtOutputSchema>;

export async function searchPriorArt(input: SearchPriorArtInput): Promise<SearchPriorArtOutput> {
  return searchPriorArtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'searchPriorArtPrompt',
  input: {schema: SearchPriorArtInputSchema},
  output: {schema: SearchPriorArtOutputSchema},
  prompt: `You are a patent attorney specializing in prior art searches.

You will use the provided patent description to identify existing patents with similar attributes.

Patent Description: {{{patentDescription}}}

Return a list of existing patents with similar attributes.`,
});

const searchPriorArtFlow = ai.defineFlow(
  {
    name: 'searchPriorArtFlow',
    inputSchema: SearchPriorArtInputSchema,
    outputSchema: SearchPriorArtOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
