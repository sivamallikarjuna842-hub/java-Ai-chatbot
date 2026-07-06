export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  active: boolean;
  tenantId: number;
  roles: string[];
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  tenantId: number | null;
  tenantName: string | null;
  isAuthenticated: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
  tenantId?: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  companyName: string;
}

export interface JwtResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  userId: number;
  name: string;
  email: string;
  tenantId: number;
  tenantName: string;
  roles: string[];
}

export type TicketPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING' | 'ESCALATED' | 'RESOLVED' | 'CLOSED';
export type TicketCategory = 'ACCOUNT' | 'BILLING' | 'TECHNICAL' | 'FEATURE_REQUEST' | 'BUG_REPORT' | 'GENERAL';

export interface Ticket {
  id: number;
  ticketId: string;
  title: string;
  description: string;
  priority: TicketPriority;
  category: TicketCategory;
  status: TicketStatus;
  resolution?: string;
  customerId: number;
  customerName: string;
  customerEmail: string;
  assigneeId?: number;
  assigneeName?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaDeadline?: string;
  escalated: boolean;
  source?: string;
}

export interface TicketRequest {
  title: string;
  description: string;
  priority?: string;
  category?: string;
  assigneeId?: number;
  source?: string;
}

export interface AIProvider {
  id: number;
  name: string;
  provider: string;
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
  active: boolean;
  primaryProvider: boolean;
  systemPrompt?: string;
  createdAt: string;
}

export interface AIProviderRequest {
  name: string;
  provider: string;
  apiKey: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  primaryProvider: boolean;
  systemPrompt?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  language: string;
  viewCount: number;
  helpfulCount: number;
  notHelpfulCount: number;
  tags?: string[];
  createdAt: string;
}

export interface FAQRequest {
  question: string;
  answer: string;
  category: string;
  language?: string;
  tags?: string[];
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  closedTickets: number;
  escalatedTickets: number;
  resolutionRate: number;
  avgResolutionTimeHours: number;
  slaCompliance: number;
  totalCustomers: number;
  totalAgents: number;
  totalFaqs: number;
  ticketsByPriority: Record<string, number>;
  ticketsByCategory: Record<string, number>;
  sentimentDistribution: Record<string, number>;
  ticketsTrend: Record<string, number>;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
