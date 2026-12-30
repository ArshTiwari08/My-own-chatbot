import { generateReply } from '../services/openai.service.js';
import { canPersist, getMessages, saveMessages } from '../services/conversation.service.js';
import { cleanHistory } from '../utils/cleanHistory.js';

export async function getHistory(req, res) {
  const { sessionId } = req.params;
  const messages = canPersist(sessionId) ? await getMessages(sessionId) : [];
  res.json({ messages });
}

export async function sendMessage(req, res) {
  const { message, sessionId, history } = req.body;
  const persist = canPersist(sessionId);
  const past = persist ? await getMessages(sessionId) : history;
  const userMessage = { role: 'user', content: message.trim() };

  const reply = await generateReply([...cleanHistory(past), userMessage]);

  if (persist) {
    await saveMessages(sessionId, [userMessage, { role: 'assistant', content: reply }])
      .catch((err) => console.error('Save failed:', err.message));
  }
  res.json({ reply });
}
