
import dotenv from 'dotenv';

dotenv.config();

const API_URL = 'https://api.ru-gate.com/v1/chat/completions';

export async function processMeeting(meetingText) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MODEL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-haiku-5-5',
        messages: [
          {
            role: 'system',
            content: `
Ты помощник для анализа расшифровок встреч.

Твоя задача:
1. Составить краткое и понятное резюме встречи.
2. Выделить конкретные задачи, которые обсуждались.
3. Не выдумывать информацию.
4. Указывать исполнителя и срок только тогда, когда они явно названы.
5. Отвечать на русском языке.

Верни результат строго в формате JSON:

{
  "summary": "Краткое резюме встречи",
  "tasks": [
    {
      "title": "Описание задачи",
      "assignee": "Имя исполнителя или null",
      "deadline": "Срок или null"
    }
  ]
}

Не добавляй Markdown и пояснения за пределами JSON.
            `,
          },
          {
            role: 'user',
            content: meetingText,
          },
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `API error ${response.status}: ${errorText}`
      );
    }

    const data = await response.json();

    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('Модель вернула пустой ответ');
    }

    return JSON.parse(content);

  } catch (error) {
    console.error('AI service error:', error.message);
    throw error;
  }
}

