import { processMeeting } from '../services/ai.service.js';

export async function createSummary(req, res) {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        error: 'Введите текст встречи',
      });
    }

    const result = await processMeeting(text);

    return res.json(result);

  }
	catch (error) {
  console.error('CLOUD ERROR:', error);

  return res.status(500).json({
    error: error.message,
  });
}
}
