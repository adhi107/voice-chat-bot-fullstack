export interface DashboardMetric {
  title: string;
  value: string;
  trend: string;
  icon: string;
  color: string;
}

export interface UsageDataPoint {
  name: string;
  chat: number;
  voice: number;
}

export interface CostDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface ActivityItem {
  type: string;
  title: string;
  meta: string;
  color: string;
}

export interface DashboardResponse {
  metrics: DashboardMetric[];
  usage_data: UsageDataPoint[];
  cost_data: CostDataPoint[];
  activity: ActivityItem[];
}

export interface KnowledgeFile {
  name: string;
  size: string;
}

export interface ConfigResponse {
  bot_display_name: string;
  response_language: string;
  primary_system_persona: string;
  selected_voice: string;
  response_delay_ms: number;
  silence_timeout_ms: number;
  knowledge_files: KnowledgeFile[];
  deployment_ready: boolean;
}

export interface ApiKeyItem {
  id?: string;
  provider: string;
  name: string;
  key: string;
  type: "LLM" | "STT" | "TTS";
  status: "active" | "error";
  last_used?: string;
  lastUsed?: string;
}

export interface ApiKeysResponse {
  provider_counts: Record<string, number>;
  keys: ApiKeyItem[];
}

export interface UserInsight {
  label: string;
  value: string;
  color: string;
  icon: string;
}

export interface UserItem {
  id?: string;
  name: string;
  email: string;
  role: string;
  status: string;
  usage: string;
}

export interface UsersResponse {
  insights: UserInsight[];
  members: UserItem[];
}

export interface BillingSummary {
  title: string;
  value: string;
  sub_value: string;
  icon: string;
  color: string;
}

export interface DailyUsagePoint {
  date: string;
  cost: number;
}

export interface BillingBreakdown {
  name: string;
  value: number;
  color: string;
}

export interface BillingLog {
  timestamp: string;
  provider: string;
  service: string;
  units: number;
  latency: string;
  cost: string;
  call_id: string;
}

export interface BillingResponse {
  summary: BillingSummary[];
  daily_usage: DailyUsagePoint[];
  breakdown: BillingBreakdown[];
  logs: BillingLog[];
}

export interface PaymentPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  accent: string;
  popular?: boolean;
}

export interface PaymentMethod {
  cardholder: string;
  last4: string;
  expiry: string;
  label: string;
}

export interface Invoice {
  date: string;
  amount: string;
  status: string;
  invoice_id: string;
}

export interface PaymentsResponse {
  current_plan: string;
  plans: PaymentPlan[];
  payment_method: PaymentMethod;
  invoices: Invoice[];
}

export interface PlaygroundResponse {
  providers: {
    llm: string[];
    stt: string[];
    tts: string[];
  };
}

export interface PlaygroundTestResponse {
  response: string;
  latency: string;
  tokens_used: number;
  total_cost: string;
  efficiency: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  last_message?: string;
  lastMessage?: string;
  time: string;
}

export interface ChatBootstrapResponse {
  conversations: ChatConversation[];
  messages: ChatMessage[];
}

export interface VoiceSessionResponse {
  session_id: string;
  assistant_name: string;
  transcriptions: Array<{ role: string; text: string }>;
}
