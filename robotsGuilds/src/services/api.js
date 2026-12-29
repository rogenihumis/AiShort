

const API_URL = import.meta.env.VITE_API_URL || '/api/summary';
export async function generateSummary(text) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Ошибка при обработке встречи');
    }

    return data;

  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
