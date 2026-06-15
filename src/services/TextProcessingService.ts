import { ChatOpenAI } from '@langchain/openai';
import { ProcessedText } from '../domain/ProcessedText';
import { TextProcessingRepository } from '../database/TextProcessingRepository';

/**
 * Service Layer - Text Processing Service
 * Contains business logic for text processing with OpenAI models
 */
export class TextProcessingService {
  private static model: ChatOpenAI;

  /**
   * Initialize the GitHub Models OpenAI GPT-4 model
   */
  private static initializeModel(): ChatOpenAI {
    if (!this.model) {
      const token = process.env.GITHUB_TOKEN;
      if (!token) {
        throw new Error('GITHUB_TOKEN is not set in environment variables');
      }

      this.model = new ChatOpenAI({
        modelName: 'gpt-4.1',
        openAIApiKey: token,
        configuration: {
          baseURL: 'https://models.inference.ai.azure.com',
          defaultHeaders: {
            'User-Agent': 'LangChain',
          },
        } as any,
        temperature: 0.7,
      });
    }
    return this.model;
  }

  /**
   * Process text using OpenAI GPT model
   * @param text - The text to process
   * @param instruction - Optional instruction/prompt for processing
   */
  static async processText(
    text: string,
    instruction?: string
  ): Promise<ProcessedText> {
    // Validate input
    if (!text || !text.trim()) {
      throw new Error('Text input cannot be empty');
    }

    if (text.length > 10000) {
      throw new Error('Text input exceeds maximum length of 10000 characters');
    }

    try {
      // Initialize OpenAI model
      const model = this.initializeModel();

      // Create the prompt with system context and user request
      let userPrompt: string;
      
      if (instruction && instruction.trim()) {
        userPrompt = `You have been given the following instruction and text to process.

INSTRUCTION: ${instruction}

TEXT:
${text}

Please follow the instruction and process the text above accordingly.`;
      } else {
        userPrompt = `Please process and analyze the following text:

TEXT:
${text}

Provide useful insights, summaries, or analysis as appropriate.`;
      }

      // Call OpenAI API using invoke
      const response = await model.invoke(userPrompt);

      // Extract the response text
      const processedOutput =
        response.content && typeof response.content === 'string'
          ? response.content
          : String(response.content);

      // Store in database
      const result = TextProcessingRepository.create({
        input: text,
        output: processedOutput,
        model: 'gpt-4.1 (GitHub Models)',
      });

      return result;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`GitHub Models API Error: ${error.message}`);
      }
      throw error;
    }
  }
}
