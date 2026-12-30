const { OPENAI_API_KEY, OPENAI_MODEL, MONGODB_URI, PORT } = process.env;

if (!OPENAI_API_KEY) throw new Error('Set OPENAI_API_KEY in server/.env');

export const env = {
  openaiApiKey: OPENAI_API_KEY,
  openaiModel: OPENAI_MODEL || 'gpt-6-luna',
  mongoUri: MONGODB_URI,
  port: PORT || 5000,
};
