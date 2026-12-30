import OpenAI from 'openai';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const client = new OpenAI({ apiKey: env.openaiApiKey, timeout: 60_000 });
const INSTRUCTIONS = 'You are VisionChat, a helpful, concise assistant. Reply in plain text.';

export async function generateReply(messages) {
  try {
    const response = await client.responses.create({
      model: env.openaiModel,
      instructions: INSTRUCTIONS,
      input: messages,
      max_output_tokens: 4000,
      store: false,
    });
    if (!response.output_text) throw new Error('Empty reply from model');
    return response.output_text;
  } catch (err) {
    console.error('OpenAI error:', err.status, err.message);
    throw new AppError(502, 'The AI service could not reply. Try again shortly.');
  }
}
