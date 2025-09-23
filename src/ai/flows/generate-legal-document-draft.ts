'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating initial drafts of basic legal documents.
 *
 * It takes a document description and jurisdiction as input and returns a draft of the legal document.
 * - generateLegalDocumentDraft - A function that handles the legal document generation process.
 * - GenerateLegalDocumentDraftInput - The input type for the generateLegalDocumentDraft function.
 * - GenerateLegalDocumentDraftOutput - The return type for the generateLegalDocumentDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLegalDocumentDraftInputSchema = z.object({
  documentDescription: z
    .string()
    .describe('A detailed description of the legal document needed.'),
  jurisdiction: z.string().describe('The relevant legal jurisdiction.'),
});

export type GenerateLegalDocumentDraftInput = z.infer<
  typeof GenerateLegalDocumentDraftInputSchema
>;

const GenerateLegalDocumentDraftOutputSchema = z.object({
  legalDocumentDraft: z
    .string()
    .describe('The generated initial draft of the legal document.'),
});

export type GenerateLegalDocumentDraftOutput = z.infer<
  typeof GenerateLegalDocumentDraftOutputSchema
>;

export async function generateLegalDocumentDraft(
  input: GenerateLegalDocumentDraftInput
): Promise<GenerateLegalDocumentDraftOutput> {
  return generateLegalDocumentDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLegalDocumentDraftPrompt',
  input: {schema: GenerateLegalDocumentDraftInputSchema},
  output: {schema: GenerateLegalDocumentDraftOutputSchema},
  prompt: `You are an AI legal assistant tasked with drafting basic legal documents.

  Based on the user's description and the specified jurisdiction, generate an initial draft of the legal document.
  Keep the draft concise and to the point.

  Document Description: {{{documentDescription}}}
  Jurisdiction: {{{jurisdiction}}}`,
});

const generateLegalDocumentDraftFlow = ai.defineFlow(
  {
    name: 'generateLegalDocumentDraftFlow',
    inputSchema: GenerateLegalDocumentDraftInputSchema,
    outputSchema: GenerateLegalDocumentDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
