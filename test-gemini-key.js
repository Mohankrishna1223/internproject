// Test script to verify Gemini API key
import { GoogleGenerativeAI } from '@google/generative-ai';

// Get API key from command line or use the one from .env
const API_KEY = process.argv[2] || 'AIzaSyDLZxE9GXnQGbkNBmQN9N8-F0VXjPpF1uY';

console.log(`Testing API key: ${API_KEY.substring(0, 6)}...${API_KEY.substring(API_KEY.length - 4)}`);

// Initialize the Gemini API
const genAI = new GoogleGenerativeAI(API_KEY);

async function testApiKey() {
  try {
    // Try to generate content as a simple test
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const result = await model.generateContent('Hello, are you working?');
    const response = result.response;
    const text = response.text();
    
    console.log('API key is valid!');
    console.log('Response:', text);
    return true;
  } catch (error) {
    console.error('API key validation failed:', error.message);
    return false;
  }
}

testApiKey();