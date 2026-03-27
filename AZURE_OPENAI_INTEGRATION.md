# Azure OpenAI Integration Guide

## Overview

This project has been integrated with **Azure OpenAI (genailab-maas-gpt-4o)** for AI-powered travel planning. The integration replaces the default Supabase functions with direct Azure OpenAI API calls.

## Configuration

### Environment Variables

The following environment variables have been added to `.env`:

```env
VITE_AZURE_OPENAI_BASE_URL="https://genailab.tcs.in"
VITE_AZURE_OPENAI_API_KEY="sk-uPKo7AMPyOSK3jxmLCk0cQ"
VITE_AZURE_OPENAI_MODEL="azure/genailab-maas-gpt-4o"
```

### How It Works

1. **Automatic Detection**: The app automatically detects if Azure OpenAI credentials are configured
2. **Fallback Support**: If Azure credentials are missing, it falls back to Supabase functions
3. **Streaming Responses**: Supports real-time streaming of AI responses for better UX

## File Structure

```
src/
├── lib/
│   ├── azureOpenAI.ts      # Azure OpenAI client and streaming logic
│   └── streamChat.ts        # Main chat interface (auto-detects Azure/Supabase)
├── components/
│   └── AzureOpenAITest.tsx  # Test component for Azure integration
└── test/
    └── azureOpenAI.test.ts  # Unit tests for Azure integration
```

## Usage

### In the Application

The `/planner` page automatically uses Azure OpenAI when configured. No code changes needed!

### Testing the Integration

1. Navigate to `/test-ai` in your browser
2. Click "Test Connection" to verify the API is working
3. Click "Test Trip Planning" to see a full trip planning example

Or visit: http://localhost:5173/test-ai

### Programmatic Usage

```typescript
import { streamAzureOpenAI } from '@/lib/azureOpenAI';

await streamAzureOpenAI({
  messages: [
    { role: 'user', content: 'Plan a trip to Paris' }
  ],
  onDelta: (chunk) => {
    // Handle streaming text chunks
    console.log(chunk);
  },
  onDone: () => {
    // Handle completion
    console.log('Stream complete');
  }
});
```

## API Details

### Request Format

```typescript
POST https://genailab.tcs.in/v1/chat/completions
Headers:
  Content-Type: application/json
  Authorization: Bearer sk-uPKo7AMPyOSK3jxmLCk0cQ

Body:
{
  "model": "azure/genailab-maas-gpt-4o",
  "messages": [
    { "role": "system", "content": "You are a travel planner..." },
    { "role": "user", "content": "Plan a trip to Paris" }
  ],
  "stream": true,
  "temperature": 0.7,
  "max_tokens": 2000
}
```

### Response Format (Streaming)

The API returns Server-Sent Events (SSE):

```
data: {"choices":[{"delta":{"content":"Hello"}}]}
data: {"choices":[{"delta":{"content":" there"}}]}
data: [DONE]
```

## Features

✅ **Streaming Support**: Real-time token-by-token responses  
✅ **System Prompts**: Pre-configured for travel planning context  
✅ **Error Handling**: Graceful fallbacks and error messages  
✅ **TypeScript**: Full type safety  
✅ **Testing**: Unit tests included  
✅ **Auto-detection**: Works seamlessly with existing code  

## Security Notes

⚠️ **API Key Security**: The API key is exposed in the frontend `.env` file. For production:
- Move API calls to a backend service
- Use environment variables that aren't exposed to the client
- Implement rate limiting and authentication

## Python Equivalent

The integration is based on this Python code:

```python
from langchain_openai import ChatOpenAI  
import httpx  

client = httpx.Client(verify=False) 
llm = ChatOpenAI( 
    base_url="https://genailab.tcs.in", 
    model="azure/genailab-maas-gpt-4o", 
    api_key="sk-uPKo7AMPyOSK3jxmLCk0cQ",
    http_client=client 
) 
response = llm.invoke("Hi") 
print(response) 
```

## Troubleshooting

### Connection Issues

If you see connection errors:
1. Verify the API key is correct in `.env`
2. Check if the base URL is accessible
3. Check browser console for CORS errors
4. Ensure SSL certificate validation isn't blocking the request

### No Response

If the AI doesn't respond:
1. Open `/test-ai` to verify the connection
2. Check browser console for errors
3. Verify environment variables are loaded (check the test page footer)

### Running Tests

```bash
npm run test
```

## Development

To modify the integration:

1. **Edit streaming logic**: `src/lib/azureOpenAI.ts`
2. **Modify system prompt**: Update the `systemMessage` in `azureOpenAI.ts`
3. **Add new features**: Extend the `streamAzureOpenAI` function
4. **Test changes**: Run tests with `npm run test`

## Next Steps

- [ ] Add conversation history management
- [ ] Implement rate limiting
- [ ] Add retry logic for failed requests
- [ ] Create backend proxy for API calls
- [ ] Add token usage tracking
- [ ] Implement caching for common queries
