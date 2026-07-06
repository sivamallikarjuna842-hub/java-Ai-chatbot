// Mock LLM Service - Replace with actual API calls when API key is configured
// This demonstrates the integration pattern

interface SentimentData {
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  confidence: number;
}

interface TicketData {
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
}

interface FAQData {
  answer: string;
  category: string;
}

const getApiKey = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('openai_api_key');
  }
  return null;
};

const getModelType = (): string => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('model_type') || 'gpt-3.5-turbo';
  }
  return 'gpt-3.5-turbo';
};

const generateMockResponse = (text: string, type: string): string => {
  const responses: Record<string, Record<string, string>> = {
    support: {
      password: 'To reset your password, visit the login page and click "Forgot Password". Follow the email verification link and create a new password.',
      account: 'You can update your account information in Settings > Profile. Changes take effect immediately.',
      billing: 'For billing inquiries, contact our billing team at support@example.com with your account details.',
      technical: 'Please describe the technical issue in detail, including your system information and when the problem started.',
    },
    sentiment: {
      default: 'Response generated based on input analysis.',
    },
    ticket: {
      default: 'Support ticket generated and assigned to the support team.',
    },
  };

  const lowerText = text.toLowerCase();
  const response = responses[type];
  
  if (!response) return 'Thank you for contacting support.';

  if (type === 'support') {
    if (lowerText.includes('password')) return response.password;
    if (lowerText.includes('account')) return response.account;
    if (lowerText.includes('bill') || lowerText.includes('payment')) return response.billing;
    if (lowerText.includes('error') || lowerText.includes('bug') || lowerText.includes('technical')) 
      return response.technical;
  }

  return response.default || 'Thank you for your message. We will respond shortly.';
};

export const analyzeMessage = async (
  message: string,
  language: string = 'en'
): Promise<string> => {
  const apiKey = getApiKey();
  const modelType = getModelType();

  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      // Make actual API call to OpenAI
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: modelType,
          messages: [
            {
              role: 'system',
              content: `You are a helpful support assistant. Respond in ${language} language. Be concise and helpful.`,
            },
            {
              role: 'user',
              content: message,
            },
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Unable to generate response.';
    } catch (error) {
      console.error('API call failed, using mock response:', error);
      return generateMockResponse(message, 'support');
    }
  }

  // Fallback to mock response
  return generateMockResponse(message, 'support');
};

export const analyzeSentiment = async (
  text: string,
  language: string = 'en'
): Promise<SentimentData> => {
  const apiKey = getApiKey();
  const modelType = getModelType();

  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: modelType,
          messages: [
            {
              role: 'system',
              content: `Analyze the sentiment of the provided text. Respond in JSON format with sentiment ("positive", "negative", "neutral"), score (0-1), and confidence (0-1).`,
            },
            {
              role: 'user',
              content: text,
            },
          ],
          temperature: 0.3,
          max_tokens: 100,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      const parsed = JSON.parse(content);
      return parsed;
    } catch (error) {
      console.error('Sentiment analysis failed, using mock:', error);
    }
  }

  // Mock sentiment analysis
  const lowerText = text.toLowerCase();
  const positiveWords = ['good', 'great', 'excellent', 'amazing', 'love', 'happy', 'perfect', 'wonderful'];
  const negativeWords = ['bad', 'terrible', 'hate', 'awful', 'horrible', 'worst', 'angry', 'disappointed'];

  const hasPositive = positiveWords.some((word) => lowerText.includes(word));
  const hasNegative = negativeWords.some((word) => lowerText.includes(word));

  let sentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
  let score = 0.5;

  if (hasPositive && !hasNegative) {
    sentiment = 'positive';
    score = 0.75;
  } else if (hasNegative && !hasPositive) {
    sentiment = 'negative';
    score = 0.25;
  }

  return {
    sentiment,
    score,
    confidence: 0.85,
  };
};

export const generateTicket = async (
  issue: string,
  language: string = 'en'
): Promise<TicketData> => {
  const apiKey = getApiKey();
  const modelType = getModelType();

  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: modelType,
          messages: [
            {
              role: 'system',
              content: `Generate a support ticket from the user's issue. Respond in JSON format with title (string), priority ("low", "medium", "high", "critical"), and category (string).`,
            },
            {
              role: 'user',
              content: issue,
            },
          ],
          temperature: 0.5,
          max_tokens: 150,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      const parsed = JSON.parse(content);
      return parsed;
    } catch (error) {
      console.error('Ticket generation failed, using mock:', error);
    }
  }

  // Mock ticket generation
  const lowerIssue = issue.toLowerCase();
  let priority: 'low' | 'medium' | 'high' | 'critical' = 'medium';
  let category = 'General';

  if (lowerIssue.includes('urgent') || lowerIssue.includes('emergency') || lowerIssue.includes('critical')) {
    priority = 'critical';
  } else if (lowerIssue.includes('important') || lowerIssue.includes('asap')) {
    priority = 'high';
  } else if (lowerIssue.includes('when') || lowerIssue.includes('question')) {
    priority = 'low';
  }

  if (lowerIssue.includes('password') || lowerIssue.includes('login') || lowerIssue.includes('account')) {
    category = 'Account';
  } else if (lowerIssue.includes('payment') || lowerIssue.includes('bill') || lowerIssue.includes('charge')) {
    category = 'Billing';
  } else if (lowerIssue.includes('error') || lowerIssue.includes('bug') || lowerIssue.includes('crash')) {
    category = 'Technical';
  }

  return {
    title: issue.substring(0, 60),
    priority,
    category,
  };
};

export const generateFAQ = async (
  question: string,
  category: string,
  language: string = 'en'
): Promise<string> => {
  const apiKey = getApiKey();
  const modelType = getModelType();

  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: modelType,
          messages: [
            {
              role: 'system',
              content: `Generate a clear and helpful FAQ answer in ${language}. Be concise and practical.`,
            },
            {
              role: 'user',
              content: `Category: ${category}\nQuestion: ${question}`,
            },
          ],
          temperature: 0.7,
          max_tokens: 300,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || '';
    } catch (error) {
      console.error('FAQ generation failed:', error);
      return '';
    }
  }

  return '';
};

export const translateText = async (
  text: string,
  targetLanguage: string,
  sourceLanguage: string = 'en'
): Promise<string> => {
  const apiKey = getApiKey();
  const modelType = getModelType();

  if (apiKey && apiKey.startsWith('sk-')) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: modelType,
          messages: [
            {
              role: 'system',
              content: `Translate text from ${sourceLanguage} to ${targetLanguage}. Return only the translated text.`,
            },
            {
              role: 'user',
              content: text,
            },
          ],
          temperature: 0.3,
          max_tokens: text.length * 1.5,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || text;
    } catch (error) {
      console.error('Translation failed:', error);
      return text;
    }
  }

  return text;
};

export const performVectorSearch = async (
  query: string,
  documents: string[],
  topK: number = 3
): Promise<{ document: string; similarity: number }[]> => {
  // This would use a vector database like Pinecone or Weaviate in production
  // For now, return mock results based on text similarity
  
  const queryLower = query.toLowerCase();
  const results = documents
    .map((doc) => {
      const docLower = doc.toLowerCase();
      const words = queryLower.split(/\s+/);
      const matches = words.filter((word) => docLower.includes(word)).length;
      const similarity = matches / Math.max(words.length, 1);
      return { document: doc, similarity };
    })
    .filter((result) => result.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK);

  return results;
};
