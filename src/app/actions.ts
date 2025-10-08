'use server';

import { generateAsciiArt } from '@/ai/flows/generate-ascii-art';
import { z } from 'zod';

const schema = z.object({
  text: z.string().min(1, { message: 'Text cannot be empty.' }).max(100, {message: "Text can't be longer than 100 characters."}),
  style: z.enum(['standard', 'block', 'banner']),
});

export interface FormState {
  message: string;
  asciiArt?: string;
  errorType?: 'validation' | 'generation';
  fieldErrors?: {
    text?: string[];
    style?: string[];
  };
}

export async function createAsciiArt(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    text: formData.get('text'),
    style: formData.get('style'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please check your input.',
      errorType: 'validation',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateAsciiArt(validatedFields.data);
    if (!result.asciiArt) {
        return {
            message: 'AI failed to generate art. Try a different input.',
            errorType: 'generation'
        }
    }
    return {
      message: 'Success!',
      asciiArt: result.asciiArt,
    };
  } catch (e) {
    return {
      message: 'An unexpected error occurred. Please try again.',
      errorType: 'generation',
    };
  }
}
