from typing import Literal

from pydantic import BaseModel, Field


class Metric(BaseModel):
    title: str
    value: str
    trend: str
    icon: str
    color: str


class UsagePoint(BaseModel):
    name: str
    chat: int
    voice: int


class CostPoint(BaseModel):
    name: str
    value: float
    color: str


class ActivityItem(BaseModel):
    type: str
    title: str
    meta: str
    color: str


class DashboardResponse(BaseModel):
    metrics: list[Metric]
    usage_data: list[UsagePoint]
    cost_data: list[CostPoint]
    activity: list[ActivityItem]


class KnowledgeFile(BaseModel):
    name: str
    size: str


class ConfigPayload(BaseModel):
    bot_display_name: str
    response_language: str
    primary_system_persona: str
    selected_voice: str
    response_delay_ms: int = Field(ge=100, le=2000)
    silence_timeout_ms: int = Field(ge=500, le=5000)


class ConfigResponse(ConfigPayload):
    knowledge_files: list[KnowledgeFile]
    deployment_ready: bool


class ApiKeyItem(BaseModel):
    id: str | None = None
    provider: str
    name: str
    key: str
    type: Literal["LLM", "STT", "TTS"]
    status: Literal["active", "error"]
    last_used: str


class ApiKeysResponse(BaseModel):
    provider_counts: dict[str, int]
    keys: list[ApiKeyItem]


class UserItem(BaseModel):
    id: str | None = None
    name: str
    email: str
    role: str
    status: str
    usage: str


class UserInsight(BaseModel):
    label: str
    value: str
    color: str
    icon: str


class UsersResponse(BaseModel):
    insights: list[UserInsight]
    members: list[UserItem]


class BillingSummary(BaseModel):
    title: str
    value: str
    sub_value: str
    icon: str
    color: str


class DailyUsagePoint(BaseModel):
    date: str
    cost: float


class BillingBreakdown(BaseModel):
    name: str
    value: float
    color: str


class BillingLog(BaseModel):
    timestamp: str
    provider: str
    service: str
    units: int
    latency: str
    cost: str
    call_id: str


class BillingResponse(BaseModel):
    summary: list[BillingSummary]
    daily_usage: list[DailyUsagePoint]
    breakdown: list[BillingBreakdown]
    logs: list[BillingLog]


class PaymentPlan(BaseModel):
    id: str
    name: str
    price: str
    features: list[str]
    accent: str
    popular: bool = False


class PaymentMethod(BaseModel):
    cardholder: str
    last4: str
    expiry: str
    label: str


class Invoice(BaseModel):
    date: str
    amount: str
    status: str
    invoice_id: str


class PaymentsResponse(BaseModel):
    current_plan: str
    plans: list[PaymentPlan]
    payment_method: PaymentMethod
    invoices: list[Invoice]


class PlaygroundProviders(BaseModel):
    llm: list[str]
    stt: list[str]
    tts: list[str]


class PlaygroundResponse(BaseModel):
    providers: PlaygroundProviders


class PlaygroundTestRequest(BaseModel):
    input_text: str
    llm_provider: str
    stt_provider: str
    tts_provider: str


class PlaygroundTestResponse(BaseModel):
    response: str
    latency: str
    tokens_used: int
    total_cost: str
    efficiency: str


class VoiceSessionResponse(BaseModel):
    session_id: str
    assistant_name: str
    transcriptions: list[dict[str, str]]
