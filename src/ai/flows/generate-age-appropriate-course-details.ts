'use server';
/**
 * @fileOverview A flow to generate age-appropriate course details for higher education.
 *
 * - generateAgeAppropriateCourseDetails - A function that handles the generation of age-appropriate course details.
 * - GenerateAgeAppropriateCourseDetailsInput - The input type for the generateAgeAppropriateCourseDetails function.
 * - GenerateAgeAppropriateCourseDetailsOutput - The return type for the generateAgeAppropriateCourseDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAgeAppropriateCourseDetailsInputSchema = z.object({
  courseDetails: z
    .string()
    .describe('The details of the higher education course.'),
  userAge: z.number().describe('The age of the user.'),
});
export type GenerateAgeAppropriateCourseDetailsInput = z.infer<
  typeof GenerateAgeAppropriateCourseDetailsInputSchema
>;

const GenerateAgeAppropriateCourseDetailsOutputSchema = z.object({
  ageAppropriateDetails: z
    .string()
    .describe('The age-appropriate and encouraging course details.'),
});
export type GenerateAgeAppropriateCourseDetailsOutput = z.infer<
  typeof GenerateAgeAppropriateCourseDetailsOutputSchema
>;

export async function generateAgeAppropriateCourseDetails(
  input: GenerateAgeAppropriateCourseDetailsInput
): Promise<GenerateAgeAppropriateCourseDetailsOutput> {
  return generateAgeAppropriateCourseDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAgeAppropriateCourseDetailsPrompt',
  input: {schema: GenerateAgeAppropriateCourseDetailsInputSchema},
  output: {schema: GenerateAgeAppropriateCourseDetailsOutputSchema},
  prompt: `You are an AI assistant specializing in providing age-appropriate and encouraging information about higher education courses.

  Given the following course details and the user's age, filter the information to be relevant, positive, and suitable for the user's age group.

  Course Details: {{{courseDetails}}}
  User Age: {{{userAge}}}

  Provide the filtered course details in an encouraging and supportive tone, focusing on the benefits and opportunities for personal and academic growth.
  `,
});

const generateAgeAppropriateCourseDetailsFlow = ai.defineFlow(
  {
    name: 'generateAgeAppropriateCourseDetailsFlow',
    inputSchema: GenerateAgeAppropriateCourseDetailsInputSchema,
    outputSchema: GenerateAgeAppropriateCourseDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

