import { AppError } from '../utils/AppError.js';

export function validateMessage(req, res, next) {
  const message = req.body?.message;
  if (typeof message !== 'string' || !message.trim())
    return next(new AppError(400, 'Type a message first.'));
  if (message.length > 4000)
    return next(new AppError(400, 'Keep messages under 4,000 characters.'));
  next();
}
