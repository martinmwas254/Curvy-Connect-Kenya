'use server';

/**
 * @fileOverview A profile description moderation AI agent.
 *
 * - moderateProfileDescription - A function that moderates profile descriptions.
 * - ModerateProfileDescriptionInput - The input type for the moderateProfileDescription function.
 * - ModerateProfileDescriptionOutput - The return type for the moderateProfileDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateProfileDescriptionInputSchema = z.object({
  profileDescription: z
    .string()
    .describe('The user profile description to be checked for inappropriate content.'),
});
export type ModerateProfileDescriptionInput = z.infer<typeof ModerateProfileDescriptionInputSchema>;

const ModerateProfileDescriptionOutputSchema = z.object({
  isFlagged: z
    .boolean()
    .describe(
      'Whether the profile description is flagged as potentially inappropriate (true) or not (false).' // Corrected description
    ),
  reason: z
    .string()
    .describe(
      'The reason why the profile description was flagged as inappropriate. Should be empty if the description is not flagged.'
    ),
});
export type ModerateProfileDescriptionOutput = z.infer<typeof ModerateProfileDescriptionOutputSchema>;

export async function moderateProfileDescription(
  input: ModerateProfileDescriptionInput
): Promise<ModerateProfileDescriptionOutput> {
  return moderateProfileDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateProfileDescriptionPrompt',
  input: {schema: ModerateProfileDescriptionInputSchema},
  output: {schema: ModerateProfileDescriptionOutputSchema},
  prompt: `You are an AI moderation tool that reviews user profile descriptions.

  Your task is to determine if the provided profile description contains any inappropriate content, such as:
  - Sexually suggestive language
  - Hate speech or discriminatory remarks
  - Explicit or violent content
  - Any content that violates community guidelines

  Based on your assessment, set the "isFlagged" output field to true if the description requires admin review, and provide a detailed "reason". If the description is appropriate, set "isFlagged" to false and the "reason" field should be empty string.

  Profile Description: {{{profileDescription}}}`, // Corrected Handlebars syntax
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
    ],
  },
});

const moderateProfileDescriptionFlow = ai.defineFlow(
  {
    name: 'moderateProfileDescriptionFlow',
    inputSchema: ModerateProfileDescriptionInputSchema,
    outputSchema: ModerateProfileDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
