import { Router } from 'express';
import { TextProcessingController } from '../controllers/TextProcessingController';

const router = Router();

/**
 * Text Processing Routes
 * Process text with Claude AI
 */

// Process text with Claude
router.post('/text-processing', TextProcessingController.processText);

export default router;
