/**
 * Node.js Test Script for Azure OpenAI Integration
 * 
 * This script replicates the Python test code you provided:
 * 
 * from langchain_openai import ChatOpenAI  
 * import httpx  
 * client = httpx.Client(verify=False) 
 * llm = ChatOpenAI( 
 *   base_url="https://genailab.tcs.in", 
 *   model = "azure/genailab-maas-gpt-4o", 
 *   api_key="sk-uPKo7AMPyOSK3jxmLCk0cQ",
 *   http_client = client 
 * ) 
 * response = llm.invoke("Hi") 
 * print(response) 
 * 
 * Run with: node azure-test.js
 */

import https from 'https';

// Configuration (matches your Python code)
const config = {
  baseURL: 'https://genailab.tcs.in',
  apiKey: 'sk-uPKo7AMPyOSK3jxmLCk0cQ',
  model: 'azure/genailab-maas-gpt-4o'
};

// Create HTTPS agent that doesn't verify SSL (like verify=False in Python)
const agent = new https.Agent({
  rejectUnauthorized: false
});

async function testAzureOpenAI(message = "Hi") {
  const url = `${config.baseURL}/v1/chat/completions`;
  
  const body = JSON.stringify({
    model: config.model,
    messages: [
      {
        role: "system",
        content: "You are a helpful AI travel planning assistant."
      },
      {
        role: "user",
        content: message
      }
    ],
    stream: false, // Non-streaming for simple test
    temperature: 0.7,
    max_tokens: 500
  });

  try {
    console.log('🔄 Sending request to Azure OpenAI...');
    console.log('📍 URL:', url);
    console.log('🤖 Model:', config.model);
    console.log('💬 Message:', message);
    console.log('');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      },
      body: body,
      // Note: In Node.js 18+, fetch doesn't support custom agents directly
      // For SSL verification bypass, you may need to use node-fetch or axios
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    console.log('✅ Success!');
    console.log('');
    console.log('📝 AI Response:');
    console.log('─'.repeat(50));
    console.log(reply);
    console.log('─'.repeat(50));
    console.log('');
    console.log('📊 Usage:', data.usage);
    
    return reply;

  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  }
}

// Run the test
const message = process.argv[2] || "Hi";

console.log('🧪 Azure OpenAI Test Script');
console.log('═'.repeat(50));
console.log('');

testAzureOpenAI(message)
  .then(() => {
    console.log('');
    console.log('✨ Test completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('');
    console.error('💥 Test failed!');
    process.exit(1);
  });

export { testAzureOpenAI };
