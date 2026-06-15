# Text Processing with Claude AI - Implementation Guide

## Setup Instructions

### 1. Get Your Anthropic API Key

1. Visit https://console.anthropic.com/
2. Sign up or log in
3. Navigate to **API Keys** section
4. Create a new API key
5. Copy the key

### 2. Configure Environment Variable

Update your `.env` file:

```env
ANTHROPIC_API_KEY=your_actual_api_key_here
```

### 3. Rebuild and Restart

```bash
npm run build
npm start
```

## API Endpoint

### Process Text with Claude Haiku 4.5

**Endpoint:** `POST /api/text-processing`

**Request:**
```bash
curl -X POST http://localhost:8000/api/text-processing \
  -H "Content-Type: application/json" \
  -d '{
    "text": "The quick brown fox jumps over the lazy dog",
    "instruction": "Summarize this sentence"
  }'
```

**Request Body:**
```json
{
  "text": "Your text to process (required, max 10000 chars)",
  "instruction": "Optional: Specific instruction for Claude"
}
```

**Successful Response (201 Created):**
```json
{
  "status": "success",
  "message": "Text processed successfully",
  "data": {
    "id": "1",
    "input": "The quick brown fox jumps over the lazy dog",
    "output": "Claude's processed response here...",
    "model": "claude-3-5-haiku-20241022",
    "createdAt": "2026-06-09T13:34:03.675Z"
  }
}
```

## All Text Processing Endpoints

### Create/Process Text
```
POST /api/text-processing
```
Process new text with Claude

## Error Handling

The API includes comprehensive error handling:

### Missing Text Field (400 Bad Request)
```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Text field is required"
}
```

### Invalid API Key (500 Internal Server Error)
```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Claude API Error: 401 invalid x-api-key"
}
```

### Text Not Found (404 Not Found)
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Processed text not found"
}
```

## Use Cases

### Summarization
```json
{
  "text": "Long article text here...",
  "instruction": "Provide a concise summary of the main points"
}
```

### Content Analysis
```json
{
  "text": "Customer feedback text...",
  "instruction": "Analyze the sentiment and extract key themes"
}
```

### Code Explanation
```json
{
  "text": "function fibonacci(n) { return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2); }",
  "instruction": "Explain what this code does in simple terms"
}
```

### Translation
```json
{
  "text": "Hello, how are you?",
  "instruction": "Translate this to Spanish"
}
```

### Creative Writing
```json
{
  "text": "A lonely lighthouse on a rocky shore",
  "instruction": "Write a short story inspired by this image description"
}
```

## Architecture

The text processing feature follows clean architecture principles:

- **Domain Layer** (`ProcessedText.ts`): Domain entity
- **Database Layer** (`TextProcessingRepository.ts`): Data persistence
- **Service Layer** (`TextProcessingService.ts`): Business logic with Claude integration
- **Controller Layer** (`TextProcessingController.ts`): HTTP request handling
- **Routes** (`routes.ts`): Endpoint definitions

## Testing Example

```bash
# Test 1: Process text
curl -X POST http://localhost:8000/api/text-processing \
  -H "Content-Type: application/json" \
  -d '{"text": "AI is transforming the world", "instruction": "Extract key themes"}'

# Test 2: Get recent processed texts
curl http://localhost:8000/api/text-processing/recent/5

# Test 3: Get all processed texts
curl http://localhost:8000/api/text-processing
```

## Notes

- **Model**: Claude 3.5 Haiku (claude-3-5-haiku-20241022) - fast and efficient
- **Temperature**: 0.7 (creative but coherent responses)
- **Max Text Length**: 10,000 characters
- **Storage**: In-memory (easily replaceable with database)
- **API Key**: Required for production use

## Troubleshooting

If you see an authentication error:
1. Verify `ANTHROPIC_API_KEY` is set correctly in `.env`
2. Check your API key hasn't expired
3. Ensure you have remaining API quota
4. Check your billing is active

For detailed LangChain documentation:
https://js.langchain.com/docs/modules/model_io/models/chat/
