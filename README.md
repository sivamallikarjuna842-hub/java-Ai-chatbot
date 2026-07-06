# Support Hub - Multi-language AI Support System

A comprehensive customer support platform with multi-language support, FAQ automation, ticket generation, and sentiment analysis powered by LLM APIs (OpenAI GPT).

## Features

### 🌍 Multi-Language Support
- Support for 6+ languages: English, Spanish, French, German, Japanese, Chinese
- Real-time language switching
- Context-aware responses in selected language
- Automatic text translation capabilities

### 💬 Support Chat
- AI-powered conversational support
- Real-time message analysis
- Context preservation across conversations
- Integration with OpenAI GPT models (3.5-turbo, 4, 4-turbo)

### 📚 FAQ Management
- Automated FAQ generation from support questions
- Category organization (Account, Billing, Technical, etc.)
- Search functionality for quick lookup
- View tracking and helpfulness ratings
- Export FAQs to CSV

### 🎫 Ticket Generation
- Automatic ticket creation from support requests
- Priority classification (low, medium, high, critical)
- Category assignment
- Status tracking (open, assigned, in_progress, resolved)
- Ticket assignment and history
- CSV export for integration with ticketing systems

### 😊 Sentiment Analysis
- Real-time emotion detection
- Sentiment scoring (0-1 scale)
- Confidence metrics
- Historical sentiment tracking
- Sentiment distribution visualization

## Technology Stack

### Frontend
- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **TypeScript** - Type safety

### Backend/AI
- **OpenAI API** - GPT models for NLP tasks
  - Chat completion for support responses
  - Sentiment analysis
  - Ticket prioritization
  - FAQ generation
- **Vector Search** - Similarity matching for FAQ lookup (foundation for Pinecone/Weaviate)

### Data & Storage
- **LocalStorage** - Client-side settings persistence
- **JSON** - Data serialization

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

### API Setup

1. Get an OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Open the Settings tab in the application
3. Paste your API key in the "OpenAI API Key" field
4. Select your preferred model (GPT-3.5 Turbo, GPT-4, or GPT-4 Turbo)
5. Click "Save Settings"

### Environment
The application stores settings in browser LocalStorage. Your API key is stored locally and never sent to external servers except OpenAI's API.

## API Reference

### LLM Service (`src/services/llmService.ts`)

#### `analyzeMessage(message: string, language: string): Promise<string>`
Generates AI responses to user messages with language support.

```typescript
const response = await analyzeMessage("How do I reset my password?", "en");
```

#### `analyzeSentiment(text: string, language: string): Promise<SentimentData>`
Analyzes emotional tone of text.

```typescript
const sentiment = await analyzeSentiment("This is amazing!", "en");
// Returns: { sentiment: 'positive', score: 0.85, confidence: 0.92 }
```

#### `generateTicket(issue: string, language: string): Promise<TicketData>`
Creates support tickets with automatic categorization and prioritization.

```typescript
const ticket = await generateTicket("Login not working after password reset", "en");
// Returns: { title: "...", priority: "high", category: "Account" }
```

#### `generateFAQ(question: string, category: string, language: string): Promise<string>`
Generates FAQ answers from questions.

```typescript
const answer = await generateFAQ("How do I reset my password?", "Account", "en");
```

#### `translateText(text: string, targetLanguage: string, sourceLanguage: string): Promise<string>`
Translates text between languages.

```typescript
const translated = await translateText("Hello world", "es", "en");
// Returns: "Hola mundo"
```

#### `performVectorSearch(query: string, documents: string[], topK: number): Promise<Object[]>`
Performs semantic search on documents (foundation for vector DB integration).

```typescript
const results = await performVectorSearch("password reset", faqs, 3);
```

## Components

### Chat Interface (`components/ChatInterface.tsx`)
- Real-time message handling
- Sentiment tracking per message
- Conversation history
- Multi-language support

### FAQ Manager (`components/FAQManager.tsx`)
- Create, edit, delete FAQs
- Full-text search
- Category filtering
- Automatic answer generation
- Usage statistics

### Ticket Generator (`components/TicketGenerator.tsx`)
- Issue submission form
- Automatic categorization
- Priority detection
- Status management
- CSV export

### Sentiment Analysis (`components/SentimentAnalysis.tsx`)
- Real-time sentiment detection
- Score visualization
- Confidence metrics
- Historical tracking
- Statistics dashboard

### Settings (`components/Settings.tsx`)
- API key management
- Model selection
- Feature toggles
- Temperature and token limits
- Advanced configuration

## Deployment

### Cloud Platforms

#### Vercel (Recommended)
```bash
npm run build
vercel
```

#### Netlify
```bash
npm run build
# Deploy the 'dist' folder
```

#### GitHub Pages
```bash
npm run build
# Push 'dist' folder contents to gh-pages branch
```

### Environment Variables (Production)
For cloud deployment, use environment variables instead of LocalStorage:

```env
VITE_OPENAI_API_KEY=sk-...
VITE_MODEL_TYPE=gpt-4
VITE_ENABLE_SENTIMENT=true
VITE_ENABLE_AUTO_FAQ=true
VITE_ENABLE_MULTILINGUAL=true
```

## Performance Optimization

- **Code Splitting**: Automatic with Vite
- **CSS Optimization**: Tailwind purges unused styles
- **Image Optimization**: SVG icons (no external images required)
- **Caching**: API responses cached in LocalStorage
- **Bundle Size**: ~377 KB (gzipped: ~116 KB)

## Security Considerations

- ✅ API keys stored locally only (never transmitted to our servers)
- ✅ HTTPS recommended for production
- ✅ Input sanitization for user messages
- ✅ Rate limiting recommended (implement on OpenAI API side)
- ✅ No persistent server-side storage of conversations (unless added)

## Future Enhancements

1. **Vector Database Integration**
   - Pinecone for semantic search
   - Weaviate for FAQ similarity matching
   - FAISS for local vector operations

2. **Advanced Features**
   - Email integration for ticket notifications
   - Slack bot for support notifications
   - Custom training on company data
   - Fine-tuned models
   - Real-time collaboration

3. **Scalability**
   - Backend API with FastAPI/Node.js
   - Database integration (PostgreSQL, MongoDB)
   - Caching layer (Redis)
   - Message queue (Celery, Bull)
   - Analytics dashboard

4. **Enterprise**
   - Role-based access control (RBAC)
   - Audit logging
   - SLA management
   - Custom branding
   - API for third-party integration

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Support

For issues and questions:
1. Check the FAQ section in the app
2. Review the component documentation
3. Test with OpenAI API key configured
4. Check browser console for error messages

## Contributing

Contributions are welcome! Feel free to submit pull requests or report issues.

## Changelog

### v1.0.0
- Initial release
- Multi-language support (6 languages)
- Chat interface with sentiment analysis
- FAQ management system
- Ticket generation with auto-prioritization
- Settings configuration panel
- OpenAI API integration
