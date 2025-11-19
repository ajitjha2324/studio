'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating DSA problems based on specified topic and difficulty.
 *
 * It includes:
 * - generateDSAProblem - A function that triggers the DSA problem generation flow.
 * - GenerateDSAProblemInput - The input type for the generateDSAProblem function.
 * - GenerateDSAProblemOutput - The output type for the generateDSAProblem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDSAProblemInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic of the DSA problem (e.g., arrays, linked lists, trees).'),
  difficulty: z
    .string()
    .describe(
      'The difficulty level of the DSA problem (e.g., easy, medium, hard).' + 
      'Be more creative, like: beginner, intermediate, expert' 
    ),
});
export type GenerateDSAProblemInput = z.infer<typeof GenerateDSAProblemInputSchema>;

const GenerateDSAProblemOutputSchema = z.object({
  problemStatement: z.string().describe('A clear and concise problem statement.'),
  inputFormat: z.string().describe('The format of the input to the problem.'),
  outputFormat: z.string().describe('The format of the expected output.'),
  constraints: z.string().describe('The constraints on the input values.'),
});
export type GenerateDSAProblemOutput = z.infer<typeof GenerateDSAProblemOutputSchema>;

export async function generateDSAProblem(input: GenerateDSAProblemInput): Promise<GenerateDSAProblemOutput> {
  return generateDSAProblemFlow(input);
}

const generateDSAProblemPrompt = ai.definePrompt({
  name: 'generateDSAProblemPrompt',
  input: {schema: GenerateDSAProblemInputSchema},
  output: {schema: GenerateDSAProblemOutputSchema},
  prompt: `You are an expert in Data Structures and Algorithms (DSA).
  Your task is to generate a DSA problem based on the given topic and difficulty.
  The problem should include a clear problem statement, input/output format, and constraints.

  Topic: {{{topic}}}
  Difficulty: {{{difficulty}}}

  Problem Statement:
  Input Format:
  Output Format:
  Constraints:`,
});

const generateDSAProblemFlow = ai.defineFlow(
  {
    name: 'generateDSAProblemFlow',
    inputSchema: GenerateDSAProblemInputSchema,
    outputSchema: GenerateDSAProblemOutputSchema,
  },
  async input => {
    const {output} = await generateDSAProblemPrompt(input);
    return output!;
  }
);
