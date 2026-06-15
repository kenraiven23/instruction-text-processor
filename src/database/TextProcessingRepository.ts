import { ProcessedText } from '../domain/ProcessedText';

/**
 * Database Layer - Text Processing Repository
 * Handles all data persistence operations for processed texts
 */
export class TextProcessingRepository {
  private static texts: ProcessedText[] = [];
  private static idCounter: number = 1;

  /**
   * Create a new processed text record
   */
  static create(text: Omit<ProcessedText, 'id' | 'createdAt'>): ProcessedText {
    const newText: ProcessedText = {
      id: String(this.idCounter++),
      ...text,
      createdAt: new Date(),
    };
    this.texts.push(newText);
    return newText;
  }
}
