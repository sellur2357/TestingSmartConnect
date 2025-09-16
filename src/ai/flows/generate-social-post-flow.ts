'use server';
/**
 * @fileOverview An AI flow for generating social media post details like images and hashtags.
 *
 * - generateSocialPostDetails - Generates a relevant image and hashtags for a given post content.
 * - GenerateSocialPostDetailsInput - The input type for the function.
 * - GenerateSocialPostDetailsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateSocialPostDetailsInputSchema = z.string().describe('The text content of the social media post.');
export type GenerateSocialPostDetailsInput = z.infer<typeof GenerateSocialPostDetailsInputSchema>;

const GenerateSocialPostDetailsOutputSchema = z.object({
  imageUrl: z.string().describe("A data URI of the generated PNG image. Format: 'data:image/png;base64,<encoded_data>'."),
  hashtags: z.array(z.string()).describe("An array of relevant hashtags for the post, each starting with '#'."),
  imagePrompt: z.string().describe("A descriptive prompt used to generate the image, based on the post content."),
});
export type GenerateSocialPostDetailsOutput = z.infer<typeof GenerateSocialPostDetailsOutputSchema>;


const socialPostPrompt = ai.definePrompt({
    name: 'socialPostPrompt',
    input: { schema: GenerateSocialPostDetailsInputSchema },
    output: { schema: z.object({
      imagePrompt: z.string().describe("Create a short, descriptive, photorealistic image generation prompt based on the user's social media post content. The prompt should be suitable for a professional social network like LinkedIn."),
      hashtags: z.array(z.string()).describe("Generate 3-5 relevant hashtags for the post, each starting with '#'."),
    })},
    prompt: `Based on the following social media post content, generate an image prompt and a list of hashtags.

Post Content: {{{prompt}}}

The image should be professional and suitable for a platform like LinkedIn. The hashtags should be relevant to the content and popular in a professional context.`,
});


const generateSocialPostDetailsFlow = ai.defineFlow(
  {
    name: 'generateSocialPostDetailsFlow',
    inputSchema: GenerateSocialPostDetailsInputSchema,
    outputSchema: GenerateSocialPostDetailsOutputSchema,
  },
  async (content) => {
    // Step 1: Generate prompt and hashtags from the content
    const { output: postDetails } = await socialPostPrompt(content);
    if (!postDetails) {
      throw new Error('Failed to generate post details from AI.');
    }
    
    // Step 2: Generate an image using the generated prompt
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a professional, high-quality, photorealistic image for a modern software company's social media. The image should be clean, well-lit, and visually appealing. Style: Professional, corporate, optimistic. Prompt: ${postDetails.imagePrompt}`,
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });

    if (!media?.url) {
      throw new Error('Image generation failed to return a data URI.');
    }

    // Step 3: Combine and return the results
    return {
      imageUrl: media.url,
      hashtags: postDetails.hashtags,
      imagePrompt: postDetails.imagePrompt,
    };
  }
);

export async function generateSocialPostDetails(input: GenerateSocialPostDetailsInput): Promise<GenerateSocialPostDetailsOutput> {
  return generateSocialPostDetailsFlow(input);
}
