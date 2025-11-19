'use server';

/**
 * @fileOverview AI-powered test case generator for code.
 *
 * - generateTestCases - A function that generates test cases for given code.
 * - GenerateTestCasesInput - The input type for the generateTestCases function.
 * - GenerateTestCasesOutput - The return type for the generateTestCases function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTestCasesInputSchema = z.object({
  code: z.string().describe('The code to generate test cases for.'),
  language: z.string().describe('The programming language of the code.'),
});
export type GenerateTestCasesInput = z.infer<typeof GenerateTestCasesInputSchema>;

const GenerateTestCasesOutputSchema = z.object({
  basicTestCases: z.string().describe('Basic test cases for the code.'),
  edgeTestCases: z.string().describe('Edge test cases for the code.'),
  largeInputTestCases: z.string().describe('Test cases with large inputs for the code.'),
  randomizedTestCases: z.string().describe('Randomized test cases for the code.'),
});
export type GenerateTestCasesOutput = z.infer<typeof GenerateTestCasesOutputSchema>;

export async function generateTestCases(input: GenerateTestCasesInput): Promise<GenerateTestCasesOutput> {
  return generateTestCasesFlow(input);
}

const generateTestCasesPrompt = ai.definePrompt({
  name: 'generateTestCasesPrompt',
  input: {schema: GenerateTestCasesInputSchema},
  output: {schema: GenerateTestCasesOutputSchema},
  prompt: `You are an AI expert in generating test cases for code.

  Given the following code and language, generate basic, edge, large input, and randomized test cases.

  Language: {{{language}}}
  Code:
  \`\`\`{{language}}
  {{{code}}}
  \`\`\`

  Return the test cases in a structured format.
`,
});

const generateTestCasesFlow = ai.defineFlow(
  {
    name: 'generateTestCasesFlow',
    inputSchema: GenerateTestCasesInputSchema,
    outputSchema: GenerateTestCasesOutputSchema,
  },
  async input => {
    const {output} = await generateTestCasesPrompt(input);
    return output!;
  }
);
