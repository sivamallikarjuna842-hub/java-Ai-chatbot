# Support Hub - Architecture Documentation

Complete technical architecture and system design documentation.

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Support Hub                          │
│              Multi-Language Support System              │
└─────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            │               │               │
        Frontend         Backend         External
        (React)          (Optional)       Services
            │               │               │
            ▼               ▼               ▼
       ┌─────────┐     ┌──────────┐   ┌──────────┐
       │  Vite   │     │ FastAPI  │   │ OpenAI   │
       │ Tailwind│     │ Python   │   │ API      │
       │ React 19│     │ Node.js  │   │          │
       └─────────┘     └──────────┘   └──────────┘
```

## Frontend Architecture

### Component Hierarchy

```
App (Main Container)
├── Header
│   ├── Logo & Title
│   └── Language Selector
├── Navigation (Tabs)
│   ├── Support Chat
│   ├── FAQ Manager
│   ├── Ticket Generator
│   ├── Sentiment Analysis
│   └── Settings
└── Content Area (Dynamic)
    ├── ChatInterface
    ├── FAQManager
    ├── TicketGenerator
    ├── SentimentAnalysis
    └── Settings
```

### File Structure

```
src/
├── App.tsx                          # Main application component
├── main.tsx                         # React entry point
├── index.css                        # Global styles (Tailwind)
├── utils/
│   └── cn.ts                        # Utility functions
├── components/
│   ├── ChatInterface.tsx            # Support chat UI
│   ├── FAQManager.tsx               # FAQ management
│   ├── TicketGenerator.tsx          # Ticket creation
│   ├── SentimentAnalysis.tsx        # Sentiment detection
│   └── Settings.tsx                 # Configuration panel
└── services/
    └── llmService.ts                # LLM API interactions
```

## Data Flow Architecture

### Support Chat Flow

```
User Input
   │
   ▼
┌──────────────────────┐
│ analyzeMessage()     │
│ (llmService.ts)      │
└──────────────────────┘
   │
   ├─ API Key Present?
   │   │
   │   YES: OpenAI API Call
   │   │   └─> Chat Completion
   │   │       ├─ Model: GPT-3.5/4
   │   │       ├─ Temperature: 0.7
   │   │       └─ Max Tokens: 500
   │   │
   │   NO: Mock Response
   │       └─> Pattern matching
   │
   ▼
Store Message in State
   │
   ▼
Update UI with Response
   │
   ├─ Sentiment Analysis
   │   └─> Display emotion icon
   │
   └─ Add Timestamp
       └─> Show message time
```

### FAQ Management Flow

```
New Question Input
   │
   ▼
┌──────────────────────┐
│ generateFAQ()        │
│ (if auto-generate)   │
└──────────────────────┘
   │
   ├─ OpenAI API Call
   │   └─> Generate Answer
   │
   ▼
FAQ Object Created
   ├─ ID: Generated timestamp
   ├─ Question: User input
   ├─ Answer: User input or generated
   ├─ Category: Dropdown selection
   ├─ Views: 0
   ├─ Helpful: 0
   └─ Created: Current date
   │
   ▼
Store in React State
   │
   ├─ Add to FAQs array
   │
   ▼
Render in List
   │
   ├─ Search filtering
   ├─ Expandable details
   ├─ Edit/Delete buttons
   └─ View/Helpful stats
```

### Ticket Generation Flow

```
Issue Description
   │
   ▼
┌──────────────────────┐
│ generateTicket()     │
│ (llmService.ts)      │
└──────────────────────┘
   │
   ├─ OpenAI API Call
   │   ├─ Analyze priority
   │   ├─ Detect category
   │   └─ Generate title
   │
   ▼
Ticket Object Created
   ├─ ID: TKT-XXX
   ├─ Title: Generated/extracted
   ├─ Description: User input
   ├─ Priority: Detected (critical/high/medium/low)
   ├─ Category: Classified
   ├─ Status: open
   └─ Created: Current date
   │
   ▼
Store in React State
   │
   ├─ Add to tickets array
   │
   ▼
Display Ticket Card
   │
   ├─ Copy to clipboard
   ├─ Change status
   ├─ Download CSV export
   └─ Share/Print
```

### Sentiment Analysis Flow

```
User Text
   │
   ▼
┌──────────────────────┐
│ analyzeSentiment()   │
│ (llmService.ts)      │
└──────────────────────┘
   │
   ├─ API Key Present?
   │   │
   │   YES: OpenAI Analysis
   │   │   └─> JSON Response
   │   │       ├─ sentiment: "positive"/"negative"/"neutral"
   │   │       ├─ score: 0-1
   │   │       └─ confidence: 0-1
   │   │
   │   NO: Keyword Matching
   │       ├─ Match positive words
   │       ├─ Match negative words
   │       └─ Return sentiment
   │
   ▼
SentimentResult Object
   ├─ text: Original input
   ├─ sentiment: Classification
   ├─ score: Numeric score
   ├─ confidence: Certainty level
   ├─ language: Selected language
   └─ timestamp: Analysis time
   │
   ▼
Store in React State
   │
   ├─ Add to results array
   │
   ▼
Display Result Card
   │
   ├─ Emoji indicator 😊
   ├─ Score bar visualization
   ├─ Confidence percentage
   ├─ Statistics dashboard
   │   ├─ Positive count
   │   ├─ Negative count
   │   └─ Neutral count
   └─ Historical tracking
```

## State Management Architecture

### React State Structure

```typescript
App Component State:
├── activeTab: 'chat' | 'faq' | 'tickets' | 'sentiment' | 'settings'
└── selectedLanguage: 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh'

ChatInterface State:
├── messages: Message[]
├── input: string
├── loading: boolean
└── error: string

FAQManager State:
├── faqs: FAQ[]
├── expandedId: string | null
├── searchTerm: string
├── newQuestion: string
├── newAnswer: string
├── newCategory: string
└── loading: boolean

TicketGenerator State:
├── tickets: Ticket[]
├── issue: string
├── loading: boolean
└── copiedId: string | null

SentimentAnalysis State:
├── results: SentimentResult[]
├── input: string
└── loading: boolean

Settings State:
├── apiKey: string
├── modelType: string
├── enableSentiment: boolean
├── enableAutoFAQ: boolean
├── enableMultilingual: boolean
├── saveStatus: 'idle' | 'saving' | 'success' | 'error'
└── errorMessage: string
```

### Persistent Storage (LocalStorage)

```javascript
{
  // Settings
  openai_api_key: "sk-...",
  model_type: "gpt-4",
  enable_sentiment: true,
  enable_auto_faq: true,
  enable_multilingual: true,
  
  // Could be added:
  // chat_history: [...],
  // faq_database: [...],
  // ticket_history: [...],
  // sentiment_log: [...]
}
```

## API Layer Architecture

### LLM Service (`src/services/llmService.ts`)

```
llmService.ts
├── Configuration
│   ├── getApiKey()
│   └── getModelType()
├── Chat Functions
│   ├── analyzeMessage()
│   │   └─> OpenAI Chat Completion
│   └── generateMockResponse()
├── Sentiment Functions
│   ├── analyzeSentiment()
│   │   └─> Sentiment Analysis
│   └── Keyword Matching
├── Ticket Functions
│   └── generateTicket()
│       └─> Priority & Category Detection
├── FAQ Functions
│   └── generateFAQ()
│       └─> Answer Generation
├── Translation Functions
│   └── translateText()
│       └─> Multi-language Support
└── Vector Search
    └── performVectorSearch()
        └─> Similarity Matching
```

### API Call Pattern

```typescript
export async function analyzeMessage(
  message: string,
  language: string
): Promise<string> {
  // 1. Check for API key
  const apiKey = getApiKey();
  
  // 2. If API key exists, use real API
  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      // 3. Make HTTP request to OpenAI
      const response = await fetch(
        'https://api.openai.com/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: getModelType(),
            messages: [...],
            temperature: 0.7,
            max_tokens: 500
          })
        }
      );
      
      // 4. Parse and return response
      const data = await response.json();
      return data.choices[0]?.message?.content;
    } catch (error) {
      // 5. Fallback on error
      return generateMockResponse(message, 'support');
    }
  }
  
  // 6. If no API key, use mock
  return generateMockResponse(message, 'support');
}
```

## Component Communication

### Props Flow

```
App
├─> ChatInterface
│   └─ language: string
│
├─> FAQManager
│   └─ language: string
│
├─> TicketGenerator
│   └─ language: string
│
├─> SentimentAnalysis
│   └─ language: string
│
└─> Settings
    └─ onLanguageChange: (language: string) => void
```

### Event Flow

```
User Interaction
   │
   ▼
Component Handler
   │
   ├─> setState (React)
   │
   ├─> API Call (if needed)
   │
   ├─> localStorage Update (if needed)
   │
   └─> UI Update (via React re-render)
```

## Technology Stack

### Frontend

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI library |
| **Build Tool** | Vite 7 | Fast build & dev server |
| **Styling** | Tailwind CSS 4 | Utility-first CSS |
| **Animation** | Framer Motion | Smooth animations |
| **Icons** | Lucide React | Icon library |
| **Language** | TypeScript | Type safety |
| **State** | React Hooks | State management |
| **HTTP** | Fetch API | API requests |
| **Storage** | LocalStorage | Client-side persistence |

### Backend (Optional)

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Framework** | FastAPI / Express | API server |
| **Language** | Python / JavaScript | Backend logic |
| **Database** | PostgreSQL / MongoDB | Data storage |
| **ORM** | SQLAlchemy / Mongoose | Database abstraction |
| **Auth** | JWT / OAuth | Authentication |
| **Cache** | Redis | Caching layer |
| **Queue** | Celery / Bull | Async jobs |

### External Services

| Service | Purpose | Cost |
|---------|---------|------|
| **OpenAI API** | LLM Processing | $0.001-0.10 per message |
| **Pinecone** | Vector Search | Free tier / $0.25-2/hour |
| **SendGrid** | Email Delivery | 100 free/month |
| **Slack** | Notifications | Free tier available |
| **Vercel** | Hosting | Free tier available |

## Deployment Architecture

### Production Deployment Options

```
Option 1: Static Hosting (Recommended)
┌─────────────┐
│   GitHub    │
│  Repository │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Vercel/Netlify │  (Build & Deploy)
└──────┬──────────┘
       │
       ▼
┌──────────────┐
│ Global CDN   │  (Edge Network)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Browser    │
└──────────────┘
```

### API Architecture (Optional Backend)

```
Frontend (React)
   │
   ├─> OpenAI API (Direct)
   │
   ├─> Optional Backend API
   │   │
   │   ├─> Database
   │   ├─> Vector DB
   │   └─> Cache Layer
   │
   └─> Email Service (SendGrid)
```

## Performance Considerations

### Bundle Size

```
Current: 377 KB (uncompressed)
Gzipped: 116 KB (with Brotli compression)

Breakdown:
├─ React + DOM: ~45 KB gzipped
├─ Dependencies: ~30 KB gzipped
├─ Tailwind CSS: ~20 KB gzipped
├─ Application code: ~20 KB gzipped
└─ Assets: ~1 KB gzipped
```

### Load Time Optimization

```
Strategies:
├─ Code Splitting (Vite)
├─ CSS Minification (Tailwind)
├─ Tree Shaking
├─ Lazy Loading
├─ CDN Distribution
└─ Browser Caching
```

### Runtime Optimization

```
Strategies:
├─ Memoization (React.memo)
├─ useCallback for callbacks
├─ useMemo for calculations
├─ Virtual scrolling (for large lists)
├─ Debouncing (for search)
└─ Request batching
```

## Security Architecture

### Client-Side Security

```
┌──────────────────────────────────────┐
│     Browser Environment              │
├──────────────────────────────────────┤
│                                      │
│  User Input                          │
│      │                               │
│      ▼                               │
│  Input Validation                    │
│      │                               │
│      ▼                               │
│  Sanitization                        │
│      │                               │
│      ▼                               │
│  API Call (to OpenAI)                │
│                                      │
│  ✓ API Key in LocalStorage only      │
│  ✓ HTTPS required                    │
│  ✓ No XSS injection                  │
│  ✓ No CSRF attacks                   │
│                                      │
└──────────────────────────────────────┘
```

## Scalability Roadmap

### Phase 1 (Current)
- Client-side only
- ~100 concurrent users
- No backend required
- ~1K FAQs in browser

### Phase 2 (MVP Backend)
- Basic API layer
- Database storage
- ~1K concurrent users
- ~100K FAQs indexed

### Phase 3 (Scale)
- Vector database
- Caching layer
- Load balancing
- ~10K concurrent users
- ML/Fine-tuning

### Phase 4 (Enterprise)
- Multi-region deployment
- Advanced analytics
- Custom integrations
- ~100K concurrent users
- SLA compliance

## Monitoring & Debugging

### Browser DevTools

```
Open DevTools (F12)
├─ Console
│   ├─ Check for errors
│   ├─ Log API responses
│   └─ Test LLM functions
├─ Network
│   ├─ Monitor API calls
│   ├─ Check response times
│   └─ Verify HTTPS
├─ Storage
│   ├─ View LocalStorage
│   ├─ Check API key
│   └─ Monitor cache
└─ Performance
    ├─ Check load time
    ├─ Monitor memory
    └─ Analyze rendering
```

### Logging

```typescript
// Add to services
function logEvent(event: string, data: Record<string, any>) {
  console.log(`[${new Date().toISOString()}] ${event}`, data);
  
  // Send to analytics if configured
  if (process.env.VITE_ANALYTICS_URL) {
    fetch(process.env.VITE_ANALYTICS_URL, {
      method: 'POST',
      body: JSON.stringify({ event, data, timestamp: new Date() })
    });
  }
}
```

---

## References

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Web Architecture Best Practices](https://web.dev/patterns)
