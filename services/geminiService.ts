import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIProvider, Message } from '../types';

// Initialize the Gemini API
const getGeminiAPI = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('Gemini API key not found. Using mock responses.');
    return null;
  }
  return new GoogleGenerativeAI(apiKey);
};

interface StreamHandlers {
  onChunk: (chunk: string) => void;
  onEnd: () => void;
  onError: (error: Error) => void;
}

const MOCK_RESPONSES: Record<AIProvider, string[]> = {
  [AIProvider.OPENAI]: [
    "As an OpenAI model, I can leverage vast datasets to provide comprehensive and nuanced answers. ",
    "My architecture is designed for complex reasoning, allowing me to understand context, generate human-like text, and even write code. ",
    "What specific task would you like to accomplish today?"
  ],
  [AIProvider.DIALOGFLOW]: [
    "Dialogflow speaking! I am optimized for creating conversational interfaces for websites, mobile apps, and IoT devices. ",
    "My strength lies in understanding user intent and providing structured, predictable responses based on predefined conversation flows. ",
    "How may I direct your query?"
  ],
  [AIProvider.GEMINI]: [
    "Hello from Gemini, Google's next-generation multimodal model. ",
    "I can understand and process information from text, code, images, and more simultaneously. ",
    "This allows me to tackle complex problems that require cross-modal reasoning. ",
    "Let's explore something creative together!"
  ],
};

const getMockResponse = (provider: AIProvider, prompt: string): string[] => {
  if (prompt.toLowerCase().includes('summarize')) {
    return ["This is a summary of our conversation. We discussed various AI models, their capabilities, and how a mock streaming interface provides a great user experience. The key takeaway is the power of real-time feedback in modern web applications."];
  }
  return MOCK_RESPONSES[provider] || MOCK_RESPONSES[AIProvider.GEMINI];
};

// Convert messages to Gemini format
const convertMessagesToGeminiHistory = (messages: Message[]) => {
  return messages.slice(0, -1).map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));
};

// Stream mock responses
const streamMockResponse = (
  provider: AIProvider,
  prompt: string,
  handlers: StreamHandlers
) => {
  const responseChunks = getMockResponse(provider, prompt);
  let chunkIndex = 0;
  let intervalId: number;

  const stream = () => {
    if (chunkIndex < responseChunks.length) {
      handlers.onChunk(responseChunks[chunkIndex]);
      chunkIndex++;
    } else {
      clearInterval(intervalId);
      handlers.onEnd();
    }
  };

  intervalId = window.setInterval(stream, 200);
  return () => clearInterval(intervalId);
};

// Stream real Gemini API response
const streamGeminiResponse = async (
  messages: Message[],
  model: string,
  handlers: StreamHandlers
) => {
  try {
    const genAI = getGeminiAPI();
    if (!genAI) {
      throw new Error('Gemini API not initialized');
    }

    const geminiModel = genAI.getGenerativeModel({ model: model || 'gemini-pro' });
    
    const lastUserMessage = messages[messages.length - 1];
    const history = convertMessagesToGeminiHistory(messages);
    
    const chat = geminiModel.startChat({
      history,
      generationConfig: {
        temperature: 0.7,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
      },
    });

    const result = await chat.sendMessageStream(lastUserMessage.content);

    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      if (chunkText) {
        handlers.onChunk(chunkText);
      }
    }
    
    handlers.onEnd();
  } catch (error) {
    console.error('Gemini API error:', error);
    handlers.onError(error as Error);
  }
};

export const streamChatResponse = (
  messages: Message[],
  provider: AIProvider,
  model: string,
  handlers: StreamHandlers
) => {
  const lastUserMessage = messages[messages.length - 1];

  // Use real Gemini API for Gemini provider if API key is available
  if (provider === AIProvider.GEMINI) {
    const genAI = getGeminiAPI();
    if (genAI) {
      streamGeminiResponse(messages, model, handlers);
      return () => {}; // Gemini handles its own cleanup
    }
  }

  // Fall back to mock responses for other providers or when API key is missing
  return streamMockResponse(provider, lastUserMessage.content, handlers);
};