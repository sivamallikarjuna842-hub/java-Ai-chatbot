# API Integration Guide

Complete documentation for integrating various APIs and services with Support Hub.

## Table of Contents

1. [OpenAI API](#openai-api)
2. [Vector Search Databases](#vector-search-databases)
3. [Email Integration](#email-integration)
4. [Slack Integration](#slack-integration)
5. [Analytics](#analytics)
6. [Custom LLM Providers](#custom-llm-providers)

---

## OpenAI API

### Setup

1. **Get API Key**
   - Visit [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Create new secret key
   - Store securely (never commit to Git)

2. **Configure in App**
   - Go to Settings tab
   - Paste API key
   - Select model type
   - Click Save

3. **Check API Status**
   ```bash
   curl https://api.openai.com/v1/models \
     -H "Authorization: Bearer sk-YOUR_KEY"
   ```

### Pricing

As of 2024:
- **GPT-3.5 Turbo**: $0.50/$1.50 per 1M input/output tokens
- **GPT-4**: $30/$60 per 1M input/output tokens
- **GPT-4 Turbo**: $10/$30 per 1M input/output tokens

### Usage Optimization

```typescript
// Use GPT-3.5 for fast responses (support chat)
const response = await analyzeMessage(text, 'en');

// Use GPT-4 for complex tasks (ticket categorization)
// Configure in Settings
const ticket = await generateTicket(issue, 'en');

// Reduce tokens for sentiment analysis
const sentiment = await analyzeSentiment(text, 'en');
// Configure: max_tokens: 50
```

### Error Handling

```typescript
try {
  const response = await analyzeMessage(message, language);
} catch (error) {
  if (error.status === 429) {
    // Rate limit - wait and retry
    await new Promise(r => setTimeout(r, 60000));
  } else if (error.status === 401) {
    // Invalid API key
    console.error('Invalid API key');
  } else if (error.status === 500) {
    // OpenAI server error - fallback to mock
  }
}
```

### Rate Limiting

Implement in backend to prevent abuse:

```python
# FastAPI example
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.post("/api/chat")
@limiter.limit("10/minute")
async def chat(request: Request, message: str):
    # Your code
```

---

## Vector Search Databases

### 1. Pinecone (Recommended)

**Perfect for:** FAQ semantic search, document similarity

**Setup:**

```bash
npm install @pinecone-database/pinecone
```

**Configuration:**

```typescript
// src/services/vectorSearch.ts
import { Pinecone } from '@pinecone-database/pinecone';

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
  environment: 'us-east-1-aws',
});

const index = pinecone.Index('support-hub');

// Store FAQ embeddings
export async function storeEmbedding(faqId: string, question: string, answer: string) {
  const vector = await generateEmbedding(`${question} ${answer}`);
  
  await index.upsert([{
    id: faqId,
    values: vector,
    metadata: { question, answer, type: 'faq' }
  }]);
}

// Search similar FAQs
export async function searchFAQs(query: string, topK = 3) {
  const queryVector = await generateEmbedding(query);
  
  const results = await index.query({
    vector: queryVector,
    topK,
    includeMetadata: true,
  });
  
  return results.matches.map(m => ({
    score: m.score,
    ...m.metadata
  }));
}

// Generate embeddings using OpenAI
async function generateEmbedding(text: string) {
  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'text-embedding-3-small',
      input: text,
    }),
  });
  
  const data = await response.json();
  return data.data[0].embedding;
}
```

**Environment Variables:**
```env
PINECONE_API_KEY=your-api-key
PINECONE_ENVIRONMENT=us-east-1-aws
PINECONE_INDEX=support-hub
```

---

### 2. Weaviate

**Perfect for:** Complex search with multiple metadata fields

**Docker Setup:**
```bash
docker run -p 8080:8080 -p 50051:50051 semitechnologies/weaviate:latest
```

**Integration:**

```typescript
// src/services/weaviate.ts
import weaviate from 'weaviate-ts-client';

const client = weaviate.client({
  scheme: 'http',
  host: 'localhost:8080',
});

// Create schema
export async function initializeWeaviate() {
  const schema = {
    classes: [{
      class: 'Faq',
      properties: [
        { name: 'question', dataType: ['text'] },
        { name: 'answer', dataType: ['text'] },
        { name: 'category', dataType: ['text'] },
        { name: 'views', dataType: ['int'] },
        { name: 'helpful', dataType: ['int'] },
      ],
      vectorizer: 'text2vec-openai',
      vectorIndexConfig: {
        name: 'hnsw',
      },
    }],
  };
  
  await client.schema.create(schema);
}

// Search with semantic similarity
export async function searchFAQs(query: string) {
  const result = await client.graphql
    .get()
    .withClassName('Faq')
    .withFields('question answer category _additional { distance }')
    .withNearText({
      concepts: [query],
    })
    .withLimit(3)
    .do();
    
  return result.data.Get.Faq;
}
```

---

### 3. FAISS (Local/Self-Hosted)

**Perfect for:** Local deployments, privacy-critical applications

**Setup:**
```bash
npm install faiss-node
```

**Usage:**

```typescript
// src/services/faiss.ts
import * as faiss from 'faiss-node';

let index: any;
const embeddings: Map<string, string> = new Map();

export async function initializeFAISS() {
  // Create HNSW index (hierarchical navigable small world)
  const dimension = 1536; // OpenAI embedding dimension
  index = new faiss.index_factory(dimension, 'Flat');
}

export async function addFAQ(faqId: string, question: string, answer: string) {
  const embedding = await getEmbedding(`${question} ${answer}`);
  
  index.add(new Float32Array(embedding));
  embeddings.set(faqId, `${question} ${answer}`);
}

export async function searchFAQs(query: string, topK = 3) {
  const queryEmbedding = await getEmbedding(query);
  
  const distances = new Float32Array(topK);
  const labels = new BigInt64Array(topK);
  
  index.search(1, new Float32Array(queryEmbedding), topK, distances, labels);
  
  return Array.from(labels).map((idx, i) => ({
    faqId: Array.from(embeddings.keys())[Number(idx)],
    score: 1 - (distances[i] / 2),
  }));
}
```

---

## Email Integration

### SendGrid

**Setup:**

```bash
npm install @sendgrid/mail
```

**Configuration:**

```typescript
// src/services/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendTicketNotification(
  email: string,
  ticketId: string,
  issue: string
) {
  await sgMail.send({
    to: email,
    from: 'support@example.com',
    subject: `New Support Ticket: ${ticketId}`,
    html: `
      <h2>Thank you for contacting support</h2>
      <p>Your ticket ID: <strong>${ticketId}</strong></p>
      <p>Issue: ${issue}</p>
      <p>We will respond shortly.</p>
    `,
  });
}

export async function sendFAQSuggestion(
  email: string,
  faqQuestion: string,
  link: string
) {
  await sgMail.send({
    to: email,
    from: 'support@example.com',
    subject: 'We found an answer to your question!',
    html: `
      <p>Hi,</p>
      <p>We found an existing answer that might help:</p>
      <p><strong>${faqQuestion}</strong></p>
      <a href="${link}">View answer</a>
    `,
  });
}
```

**Environment:**
```env
SENDGRID_API_KEY=SG.your-api-key
```

### Alternative: Resend

```bash
npm install resend
```

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'onboarding@resend.dev',
  to: email,
  subject: 'Support Ticket Created',
  html: '<h1>Your ticket has been created</h1>',
});
```

---

## Slack Integration

### Setup

```bash
npm install @slack/bolt @slack/web-api
```

**Configuration:**

```typescript
// src/services/slack.ts
import { App } from '@slack/bolt';

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

// Post ticket to Slack
export async function notifySlack(ticket: Ticket) {
  await app.client.chat.postMessage({
    channel: '#support-tickets',
    blocks: [
      {
        type: 'header',
        text: { type: 'plain_text', text: `New Ticket: ${ticket.id}` },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*Priority*\n${ticket.priority.toUpperCase()}`,
          },
          {
            type: 'mrkdwn',
            text: `*Category*\n${ticket.category}`,
          },
        ],
      },
      {
        type: 'section',
        text: { type: 'mrkdwn', text: `*Issue:*\n${ticket.description}` },
      },
      {
        type: 'actions',
        elements: [
          {
            type: 'button',
            text: { type: 'plain_text', text: 'View Ticket' },
            url: `https://support.example.com/tickets/${ticket.id}`,
          },
        ],
      },
    ],
  });
}

// Listen for slack commands
app.command('/support', async ({ ack, body, respond }) => {
  ack();
  
  const issue = body.text;
  const ticket = await generateTicket(issue, 'en');
  
  await respond({
    text: `Ticket created: ${ticket.id}`,
  });
});
```

**Environment:**
```env
SLACK_BOT_TOKEN=xoxb-your-token
SLACK_SIGNING_SECRET=your-signing-secret
SLACK_CHANNEL_ID=C1234567890
```

---

## Analytics

### Google Analytics Integration

```typescript
// src/services/analytics.ts
export function initializeAnalytics() {
  window.gtag('config', 'GA_MEASUREMENT_ID');
}

export function trackEvent(eventName: string, eventData?: Record<string, any>) {
  window.gtag('event', eventName, eventData);
}

export function trackSentiment(sentiment: string, score: number) {
  trackEvent('sentiment_analysis', {
    sentiment,
    score,
    timestamp: new Date().toISOString(),
  });
}

export function trackTicketCreated(priority: string, category: string) {
  trackEvent('ticket_created', {
    priority,
    category,
  });
}
```

### Mixpanel

```bash
npm install mixpanel-browser
```

```typescript
import mixpanel from 'mixpanel-browser';

mixpanel.init('YOUR_TOKEN');

// Track events
mixpanel.track('Message Sent', {
  language: selectedLanguage,
  sentiment: sentimentResult.sentiment,
});

mixpanel.track('Ticket Generated', {
  priority: ticket.priority,
  category: ticket.category,
});
```

---

## Custom LLM Providers

### Anthropic Claude

```bash
npm install @anthropic-ai/sdk
```

**Usage:**

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function analyzeWithClaude(message: string): Promise<string> {
  const response = await client.messages.create({
    model: 'claude-3-opus-20240229',
    max_tokens: 1024,
    messages: [
      { role: 'user', content: message },
    ],
  });
  
  return response.content[0].type === 'text' ? response.content[0].text : '';
}
```

### Google Gemini

```bash
npm install @google/generative-ai
```

**Usage:**

```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function analyzeWithGemini(message: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  
  const result = await model.generateContent(message);
  const response = await result.response;
  
  return response.text();
}
```

### Local LLM (Ollama)

```bash
# Install Ollama
# Run: ollama pull llama2
# Server runs on localhost:11434
```

**Usage:**

```typescript
export async function analyzeWithOllama(message: string): Promise<string> {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model: 'llama2',
      prompt: message,
      stream: false,
    }),
  });
  
  const data = await response.json();
  return data.response;
}
```

---

## Backend API Integration

### FastAPI Backend (Python)

```python
# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import openai

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/chat")
async def chat(message: str, language: str = "en"):
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": f"You are a helpful support assistant. Respond in {language}."},
            {"role": "user", "content": message}
        ],
    )
    return {"response": response.choices[0].message.content}

@app.post("/api/sentiment")
async def sentiment(text: str):
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "Analyze sentiment. Return JSON: {sentiment, score, confidence}"},
            {"role": "user", "content": text}
        ],
    )
    return json.loads(response.choices[0].message.content)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

**Update Frontend:**

```typescript
// src/services/llmService.ts
const API_URL = process.env.VITE_API_URL || 'http://localhost:8000';

export async function analyzeMessage(message: string, language: string): Promise<string> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, language }),
  });
  
  const data = await response.json();
  return data.response;
}
```

---

## Rate Limiting Strategy

```typescript
// src/utils/rateLimit.ts
class RateLimiter {
  private tokens = 60;
  private refillRate = 1; // tokens per second
  private lastRefill = Date.now();
  
  async acquire(tokensNeeded = 1): Promise<void> {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(60, this.tokens + elapsed * this.refillRate);
    this.lastRefill = now;
    
    if (this.tokens >= tokensNeeded) {
      this.tokens -= tokensNeeded;
      return;
    }
    
    const waitTime = (tokensNeeded - this.tokens) / this.refillRate * 1000;
    await new Promise(r => setTimeout(r, waitTime));
    
    return this.acquire(tokensNeeded);
  }
}

export const limiter = new RateLimiter();
```

---

## Monitoring & Logging

```typescript
// src/services/monitoring.ts
export function logEvent(event: string, data: Record<string, any>) {
  console.log(`[${new Date().toISOString()}] ${event}`, data);
  
  // Send to monitoring service
  if (process.env.VITE_MONITORING_URL) {
    fetch(process.env.VITE_MONITORING_URL, {
      method: 'POST',
      body: JSON.stringify({ event, data, timestamp: new Date() }),
    }).catch(console.error);
  }
}

export function logError(error: Error, context: Record<string, any>) {
  console.error(`Error: ${error.message}`, context);
  
  // Send to error tracking (Sentry, etc.)
  if (window.Sentry) {
    window.Sentry.captureException(error, { contexts: { context } });
  }
}
```

---

## Testing Integrations

```typescript
// src/services/__tests__/apiIntegration.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { analyzeMessage, analyzeSentiment } from '../llmService';

describe('LLM API Integration', () => {
  beforeEach(() => {
    localStorage.setItem('openai_api_key', process.env.OPENAI_API_KEY!);
  });
  
  it('should analyze messages', async () => {
    const response = await analyzeMessage('How do I reset my password?', 'en');
    expect(response).toBeString();
    expect(response.length).toBeGreaterThan(0);
  });
  
  it('should analyze sentiment', async () => {
    const sentiment = await analyzeSentiment('I love this product!', 'en');
    expect(sentiment.sentiment).toBe('positive');
    expect(sentiment.score).toBeGreaterThan(0.5);
  });
});
```

---

For more information, visit:
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Pinecone Docs](https://docs.pinecone.io)
- [Slack Bolt Docs](https://slack.dev/bolt-js/)
- [SendGrid Docs](https://docs.sendgrid.com)
