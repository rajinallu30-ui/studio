'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating an image related to the content being displayed.
 *
 * The flow takes a content description as input and generates an image based on that description.
 * It exports:
 *   - `generateContentRelatedImage`: The main function to trigger the image generation flow.
 *   - `GenerateContentRelatedImageInput`: The input type for the function.
 *   - `GenerateContentRelatedImageOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentRelatedImageInputSchema = z.object({
  contentDescription: z
    .string()
    .describe('A description of the content for which to generate an image.'),
});
export type GenerateContentRelatedImageInput = z.infer<
  typeof GenerateContentRelatedImageInputSchema
>;

const GenerateContentRelatedImageOutputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      'The generated image as a data URI that includes a MIME type and Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateContentRelatedImageOutput = z.infer<
  typeof GenerateContentRelatedImageOutputSchema
>;

export async function generateContentRelatedImage(
  input: GenerateContentRelatedImageInput
): Promise<GenerateContentRelatedImageOutput> {
  return generateContentRelatedImageFlow(input);
}

const generateContentRelatedImagePrompt = ai.definePrompt({
  name: 'generateContentRelatedImagePrompt',
  input: {schema: GenerateContentRelatedImageInputSchema},
  output: {schema: GenerateContentRelatedImageOutputSchema},
  prompt: `Generate an image related to the following content description: {{{contentDescription}}}.`, // Ensure proper Handlebars syntax
});

const generateContentRelatedImageFlow = ai.defineFlow(
  {
    name: 'generateContentRelatedImageFlow',
    inputSchema: GenerateContentRelatedImageInputSchema,
    outputSchema: GenerateContentRelatedImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.contentDescription,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });
    return {imageUri: media.url!};
  }
);
