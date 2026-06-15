/**
 * Text Processing Domain Entity
 * Represents the core business logic entity for text processing
 */
export interface ProcessedText {
  id: string;
  input: string;
  output: string;
  model: string;
  createdAt: Date;
}

export class ProcessedTextEntity implements ProcessedText {
  id: string;
  input: string;
  output: string;
  model: string;
  createdAt: Date;

  constructor(id: string, input: string, output: string, model: string) {
    this.id = id;
    this.input = input;
    this.output = output;
    this.model = model;
    this.createdAt = new Date();
  }
}
