// Keep only valid recent messages, since history can come from the browser
export const cleanHistory = (list) =>
  (Array.isArray(list) ? list : [])
    .filter((m) => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string')
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 8000) }));
