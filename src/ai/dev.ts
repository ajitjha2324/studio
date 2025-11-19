import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-code-for-errors.ts';
import '@/ai/flows/generate-test-cases.ts';
import '@/ai/flows/generate-dsa-problems.ts';