# MERN AI Chatbot Interface

A modern React-based chatbot interface that supports multiple AI providers including Google Gemini, OpenAI, and Dialogflow.

## Features

- 🤖 Multiple AI Provider Support (Gemini, OpenAI, Dialogflow)
- 💬 Real-time streaming responses
- 🎨 Modern UI with Tailwind CSS
- 📱 Responsive design
- ⚡ Built with Vite for fast development
- 🔧 TypeScript for type safety

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key (for Gemini functionality)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Google Gemini API

#### Option A: Get API Key from Google AI Studio (Recommended)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

#### Option B: Use Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the "Generative Language API"
4. Go to "Credentials" → "Create Credentials" → "API Key"
5. Copy the generated API key

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   GEMINI_API_KEY=your_actual_api_key_here
   ```

   Replace `your_actual_api_key_here` with the API key you obtained from Google.

### 4. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Configuration

### Environment Variables

- `VITE_GEMINI_API_KEY`: Your Google Gemini API key (required for Gemini functionality)
- `GEMINI_API_KEY`: Fallback API key for server-side usage

### Supported Models

#### Gemini Models
- `gemini-pro`: Text-only input and output
- `gemini-pro-vision`: Text and image input, text output

## Usage

1. **Select AI Provider**: Choose between Gemini, OpenAI, or Dialogflow from the dropdown
2. **Select Model**: Pick the appropriate model for your use case
3. **Start Chatting**: Type your message and press Enter or click Send
4. **Real-time Responses**: See responses stream in real-time
5. **Clear Chat**: Use the clear button to start a new conversation
6. **Summarize**: Click summarize to get a summary of the current conversation

## API Integration

### Gemini API Features

- **Streaming Responses**: Real-time token streaming for better UX
- **Conversation History**: Maintains context across messages
- **Error Handling**: Graceful fallback to mock responses if API fails
- **Temperature Control**: Configurable response creativity (0.7 default)

### Fallback Behavior

If no API key is provided or the API fails:
- The application falls back to mock responses
- All features remain functional for testing
- Console warnings indicate when using mock mode

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint
- `npm run type-check`: Run TypeScript type checking

### Project Structure

```
├── components/          # React components
│   ├── ChatHeader.tsx
│   ├── ChatInput.tsx
│   ├── ChatWindow.tsx
│   ├── Message.tsx
│   └── MessageList.tsx
├── hooks/              # Custom React hooks
│   └── useChat.ts
├── services/           # API services
│   ├── chatService.ts
│   └── geminiService.ts
├── types.ts           # TypeScript type definitions
├── constants.ts       # Application constants
└── styles.css        # Global styles
```

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Ensure the API key is correctly set in `.env`
   - Check that the Generative Language API is enabled in Google Cloud
   - Verify the API key has proper permissions

2. **Build Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check TypeScript errors with `npm run type-check`

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check that PostCSS and Autoprefixer are installed

4. **CORS Issues**
   - Gemini API should work from browsers, but if you encounter CORS issues, consider using a proxy server

### Getting Help

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key setup
3. Ensure all dependencies are installed correctly
4. Check the network tab for failed API requests

## Security Notes

- Never commit your `.env` file to version control
- Use environment variables for API keys
- Consider using a backend proxy for production applications
- Regularly rotate your API keys

## License

This project is open source and available under the MIT License.