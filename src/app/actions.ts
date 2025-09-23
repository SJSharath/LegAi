'use server';

import type { SuggestLegalClaimsInput } from '@/ai/flows/suggest-legal-claims';
import { suggestLegalClaims } from '@/ai/flows/suggest-legal-claims';
import type { GenerateLegalDocumentDraftInput } from '@/ai/flows/generate-legal-document-draft';
import { generateLegalDocumentDraft } from '@/ai/flows/generate-legal-document-draft';
import type { SearchPriorArtInput } from '@/ai/flows/search-prior-art';
import { searchPriorArt } from '@/ai/flows/search-prior-art';

export async function submitSuggestClaims(data: SuggestLegalClaimsInput) {
  try {
    const result = await suggestLegalClaims(data);
    return { data: result, success: true };
  } catch (e) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error, success: false };
  }
}

export async function submitDraftDocument(data: GenerateLegalDocumentDraftInput) {
  try {
    const result = await generateLegalDocumentDraft(data);
    return { data: result, success: true };
  } catch (e) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error, success: false };
  }
}

export async function submitSearchPriorArt(data: SearchPriorArtInput) {
  try {
    const result = await searchPriorArt(data);
    return { data: result, success: true };
  } catch (e) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error, success: false };
  }
}
