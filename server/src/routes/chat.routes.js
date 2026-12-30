import { Router } from 'express';
import { getHistory, sendMessage } from '../controllers/chat.controller.js';
import { validateMessage } from '../middlewares/validate.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/', validateMessage, asyncHandler(sendMessage));
router.get('/:sessionId', asyncHandler(getHistory));

export default router;
