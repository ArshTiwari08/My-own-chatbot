import Conversation from '../models/conversation.model.js';
import { isDbReady } from '../config/db.js';

export async function getMessages(sessionId) {
  const conversation = await Conversation.findOne({ sessionId }).lean();
  return (conversation?.messages ?? []).map(({ role, content }) => ({ role, content }));
}

export async function saveMessages(sessionId, messages) {
  await Conversation.updateOne(
    { sessionId },
    { $push: { messages: { $each: messages } } },
    { upsert: true },
  );
}

export const canPersist = (sessionId) =>
  isDbReady() && typeof sessionId === 'string' && /^[\w-]{16,64}$/.test(sessionId);
