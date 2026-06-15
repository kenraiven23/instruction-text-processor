# Express Clean Architecture Server

A professional Express.js server built with TypeScript following Clean Architecture principles.

## Architecture Layers

```
src/
├── config/           # Configuration files
├── controllers/      # HTTP request handlers (API layer)
├── services/         # Business logic layer
├── domain/           # Domain entities (core business models)
├── database/         # Data access layer (repositories)
├── middleware/       # Express middleware
├── routes/           # Route definitions
├── utils/            # Utility functions
└── index.ts          # Application entry point
```

## Architecture Principles

### 1. **Controllers (API Layer)**
- Handles HTTP requests and responses
- Validates incoming data
- Delegates business logic to services

### 2. **Services (Business Logic Layer)**
- Contains core business logic
- Validates business rules
- Coordinates between controllers and database layer

### 3. **Domain (Domain Layer)**
- Contains entity definitions
- Represents core business concepts
- Encapsulates business rules within entities

### 4. **Database (Data Access Layer)**
- Handles all database operations
- Implements Repository pattern
- Provides abstraction for data persistence
- Currently uses in-memory storage (easily replaceable with real DB)

## Project Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start the server (production)
npm start

# Start the server (development with ts-node)
npm run dev

# Watch mode for development
npm run watch
```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Text Processing Endpoints (Claude AI)

#### Process Text with Claude Haiku 4.5
```
POST /api/text-processing
Content-Type: application/json

{
  "text": "Your text to process here",
  "instruction": "Optional: Specific instruction for Claude (e.g., 'Summarize this')"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Text processed successfully",
  "data": {
    "id": "1",
    "input": "Your text to process here",
    "output": "Claude's response here",
    "model": "claude-3-5-haiku-20241022",
    "createdAt": "2026-06-09T13:34:03.675Z"
  }
}
```

## Environment Variables

Create a `.env` file in the root directory:

```
NODE_ENV=development
PORT=8000
LOG_LEVEL=info
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

### Getting Your Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API keys section
4. Create a new API key
5. Copy and paste it into the `ANTHROPIC_API_KEY` variable in your `.env` file

**Note:** Keep your API key private and never commit it to version control.


## Features

- ✅ TypeScript support
- ✅ Clean Architecture pattern
- ✅ Error handling middleware
- ✅ CORS enabled
- ✅ Request validation
- ✅ Repository pattern for data access
- ✅ Service layer for business logic
- ✅ Async/await support with error handling


## Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:8000`

Health check: `http://localhost:8000/health`

API endpoints: `http://localhost:8000/api/...`

## License

ISC
