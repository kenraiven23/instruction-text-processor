import { Request, Response, NextFunction } from 'express';
import { TextProcessingService } from '../services/TextProcessingService';
import { asyncHandler, ApiError } from '../middleware/errorHandler';

/**
 * Controller Layer - Text Processing Controller
 * Handles HTTP requests for text processing with Claude AI
 */
export class TextProcessingController {
  /**
   * POST /text-processing - Process text with Claude
   * Body: { text: string, instruction?: string }
   */
  static processText = asyncHandler(
    async (req: Request, res: Response, _next: NextFunction) => {
      const { text, instruction } = req.body;

      // Validate input
      if (!text) {
        const error: ApiError = new Error('Text field is required');
        error.statusCode = 400;
        throw error;
      }

      if (typeof text !== 'string') {
        const error: ApiError = new Error('Text must be a string');
        error.statusCode = 400;
        throw error;
      }

      if (instruction && typeof instruction !== 'string') {
        const error: ApiError = new Error('Instruction must be a string');
        error.statusCode = 400;
        throw error;
      }

      const result = await TextProcessingService.processText(text, instruction);

      res.status(201).json({
        status: 'success',
        message: 'Text processed successfully',
        data: result,
      });
    }
  );
}
