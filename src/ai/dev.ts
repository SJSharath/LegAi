import { config } from 'dotenv';
config();

import '@/ai/flows/search-prior-art.ts';
import '@/ai/flows/generate-legal-document-draft.ts';
import '@/ai/flows/suggest-legal-claims.ts';