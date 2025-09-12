
'use server';

import { generateBirthdayWish, GenerateBirthdayWishInput } from '@/ai/flows/generate-birthday-wish';

export async function getAIBirthdayWish(data: GenerateBirthdayWishInput) {
  try {
    const result = await generateBirthdayWish(data);
    if (result.birthdayWish) {
      return { success: true, wish: result.birthdayWish };
    } else {
      return { success: false, error: 'Failed to generate a wish. The result was empty.' };
    }
  } catch (e) {
    console.error(e);
    return { success: false, error: 'An unexpected error occurred while generating the AI wish. Please try again.' };
  }
}

// In a real application, you would add form validation (e.g., with Zod)
// and save the wish to a database.
export async function submitWish(formData: FormData) {
  const name = formData.get('name');
  const wish = formData.get('wish');

  console.log('New wish submitted:', { name, wish });
  
  // This is a mock response.
  return {
    success: true,
    message: `Thank you for your lovely wish, ${name}!`,
  };
}
