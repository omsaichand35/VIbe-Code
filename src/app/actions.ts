'use server';

import { z } from 'zod';
import figlet from 'figlet';

const schema = z.object({
  text: z.string().min(1, { message: 'Text cannot be empty.' }).max(20, {message: "Text can't be longer than 20 characters."}),
  style: z.enum(['Standard', 'Block', 'Banner', 'Slant', 'Ghost', 'Graffiti']),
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
    const { text, style } = validatedFields.data;
    const asciiArt = await new Promise<string>((resolve, reject) => {
        figlet.text(text, { font: style as figlet.Fonts, width: 80, whitespaceBreak: true }, (err, data) => {
            if (err) {
                console.log('Something went wrong...');
                console.dir(err);
                return reject('Failed to generate ASCII art.');
            }
            if (data) {
                resolve(data);
            } else {
                reject('Failed to generate ASCII art.');
            }
        });
    });

    return {
      message: 'Success!',
      asciiArt: asciiArt,
    };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'An unexpected error occurred. Please try again.';
    return {
      message,
      errorType: 'generation',
    };
  }
}
