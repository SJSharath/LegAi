// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Suggests potential legal claims or defenses based on input fact patterns and jurisdiction.
 *
 * - suggestLegalClaims - A function that suggests legal claims or defenses.
 * - SuggestLegalClaimsInput - The input type for the suggestLegalClaims function.
 * - SuggestLegalClaimsOutput - The return type for the suggestLegalClaims function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLegalClaimsInputSchema = z.object({
  factPattern: z.string().describe('A detailed description of the fact pattern.'),
  jurisdiction: z.string().describe('The relevant jurisdiction for the legal claims.'),
});
export type SuggestLegalClaimsInput = z.infer<typeof SuggestLegalClaimsInputSchema>;

const SuggestLegalClaimsOutputSchema = z.object({
  legalClaims: z.array(z.string()).describe('A list of potential legal claims or defenses.'),
});
export type SuggestLegalClaimsOutput = z.infer<typeof SuggestLegalClaimsOutputSchema>;

export async function suggestLegalClaims(input: SuggestLegalClaimsInput): Promise<SuggestLegalClaimsOutput> {
  return suggestLegalClaimsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLegalClaimsPrompt',
  input: {schema: SuggestLegalClaimsInputSchema},
  output: {schema: SuggestLegalClaimsOutputSchema},
  prompt: `Given the following fact pattern and jurisdiction, suggest potential legal claims or defenses:

Fact Pattern: {{{factPattern}}}
Jurisdiction: {{{jurisdiction}}}

Provide a list of legal claims or defenses that may be applicable.`,
});

const suggestLegalClaimsFlow = ai.defineFlow(
  {
    name: 'suggestLegalClaimsFlow',
    inputSchema: SuggestLegalClaimsInputSchema,
    outputSchema: SuggestLegalClaimsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
