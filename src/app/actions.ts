
'use server';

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
