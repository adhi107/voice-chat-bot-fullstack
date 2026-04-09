from datetime import datetime

from .mongo import get_database


async def seed_database() -> None:
    db = get_database()

    if await db.dashboard.count_documents({}) == 0:
        await db.dashboard.insert_one(
            {
                "metrics": [
                    {"title": "Total Requests", "value": "128,492", "trend": "+12.5%", "icon": "Zap", "color": "blue"},
                    {"title": "Total Cost", "value": "$1,240.20", "trend": "+8.2%", "icon": "DollarSign", "color": "purple"},
                    {"title": "Active Chat Sessions", "value": "24", "trend": "-2", "icon": "Activity", "color": "emerald"},
                    {"title": "Active Voice Calls", "value": "12", "trend": "+4", "icon": "TrendingUp", "color": "orange"},
                ],
                "usage_data": [
                    {"name": "Mon", "chat": 4000, "voice": 2400},
                    {"name": "Tue", "chat": 3000, "voice": 1398},
                    {"name": "Wed", "chat": 2000, "voice": 9800},
                    {"name": "Thu", "chat": 2780, "voice": 3908},
                    {"name": "Fri", "chat": 1890, "voice": 4800},
                    {"name": "Sat", "chat": 2390, "voice": 3800},
                    {"name": "Sun", "chat": 3490, "voice": 4300},
                ],
                "cost_data": [
                    {"name": "LLM", "value": 400, "color": "#3b82f6"},
                    {"name": "STT", "value": 300, "color": "#a855f7"},
                    {"name": "TTS", "value": 200, "color": "#ec4899"},
                ],
                "activity": [
                    {"type": "KEY", "title": "New API Key Created", "meta": "Just now • Production Env", "color": "bg-blue-500"},
                    {"type": "BILL", "title": "Invoice Paid", "meta": "2 hours ago • $1,240.20", "color": "bg-emerald-500"},
                    {"type": "VOICE", "title": "LiveKit Room Active", "meta": "5 hours ago • 12 active callers", "color": "bg-purple-500"},
                    {"type": "USER", "title": "Member Invited", "meta": "Yesterday • sarah@example.com", "color": "bg-orange-500"},
                ],
            }
        )

    if await db.app_config.count_documents({}) == 0:
        await db.app_config.insert_one(
            {
                "bot_display_name": "Sales Executive Sarah",
                "response_language": "English (US)",
                "primary_system_persona": "You are an empathetic customer support agent specializing in billing queries. Always remain professional, verify user identity before sharing data, and use a friendly, helpful tone.",
                "selected_voice": "Sarah (Neural)",
                "response_delay_ms": 450,
                "silence_timeout_ms": 1200,
                "knowledge_files": [
                    {"name": "Returns_FAQ.pdf", "size": "1.2 MB"},
                    {"name": "API_Integration.docx", "size": "840 KB"},
                ],
                "deployment_ready": True,
            }
        )

    if await db.api_keys.count_documents({}) == 0:
        await db.api_keys.insert_many(
            [
                {"provider": "OpenAI", "name": "GPT-4 Production", "key": "sk-proj-********************4jK2", "type": "LLM", "status": "active", "last_used": "2m ago"},
                {"provider": "Deepgram", "name": "STT Realtime", "key": "dg-********************8xP9", "type": "STT", "status": "active", "last_used": "1h ago"},
                {"provider": "ElevenLabs", "name": "TTS Premium", "key": "el-********************0zL1", "type": "TTS", "status": "error", "last_used": "3h ago"},
            ]
        )

    if await db.users.count_documents({}) == 0:
        await db.users.insert_many(
            [
                {"name": "Durga Prasad", "email": "durga@ai.core", "role": "Owner", "status": "active", "usage": "48.2k tokens"},
                {"name": "Sarah Miller", "email": "sarah@example.com", "role": "Developer", "status": "active", "usage": "12.5k tokens"},
                {"name": "John Doe", "email": "john@example.com", "role": "Billing", "status": "pending", "usage": "0 tokens"},
                {"name": "Elena Vance", "email": "elena@vance.io", "role": "Analyst", "status": "active", "usage": "2.1k tokens"},
            ]
        )

    if await db.billing.count_documents({}) == 0:
        await db.billing.insert_one(
            {
                "summary": [
                    {"title": "Current Period", "value": "$1,240.20", "sub_value": "Next billing: May 01, 2026", "icon": "BarChart3", "color": "blue"},
                    {"title": "Month over Month", "value": "-12.4%", "sub_value": "Reduced by optimizations", "icon": "TrendingDown", "color": "emerald"},
                    {"title": "Unbilled Usage", "value": "$84.50", "sub_value": "Updated 5 mins ago", "icon": "CreditCard", "color": "purple"},
                ],
                "daily_usage": [
                    {"date": "Apr 01", "cost": 45.20},
                    {"date": "Apr 02", "cost": 52.80},
                    {"date": "Apr 03", "cost": 38.40},
                    {"date": "Apr 04", "cost": 65.10},
                    {"date": "Apr 05", "cost": 48.90},
                    {"date": "Apr 06", "cost": 55.40},
                    {"date": "Apr 07", "cost": 22.30},
                ],
                "breakdown": [
                    {"name": "LLM Services", "value": 780.50, "color": "#3b82f6"},
                    {"name": "STT Processing", "value": 320.30, "color": "#a855f7"},
                    {"name": "TTS Generation", "value": 139.40, "color": "#ec4899"},
                ],
                "logs": [
                    {"timestamp": "2026-04-07 14:35:12", "provider": "OpenAI GPT-4", "service": "GPT", "units": 321, "latency": "0.19s", "cost": "$0.073", "call_id": "BD2738-1"},
                    {"timestamp": "2026-04-07 14:36:28", "provider": "Deepgram", "service": "STT", "units": 188, "latency": "0.14s", "cost": "$0.021", "call_id": "BD2738-2"},
                    {"timestamp": "2026-04-07 14:37:54", "provider": "ElevenLabs", "service": "TTS", "units": 94, "latency": "0.27s", "cost": "$0.031", "call_id": "BD2738-3"},
                ],
            }
        )

    if await db.payments.count_documents({}) == 0:
        await db.payments.insert_one(
            {
                "current_plan": "pro",
                "plans": [
                    {"id": "free", "name": "Starter", "price": "$0", "features": ["500 Tokens/Mo", "1 Chatbot Instance", "Standard LLM Support", "Community Support"], "accent": "zinc", "popular": False},
                    {"id": "pro", "name": "Professional", "price": "$99", "features": ["50k Tokens/Mo", "10 Chatbot Instances", "Priority voicebot", "STT/TTS Realtime API", "Dedicated Support"], "accent": "blue", "popular": True},
                    {"id": "ent", "name": "Enterprise", "price": "Custom", "features": ["Unlimited Tokens", "Unlimited Bots", "Custom Fine-tuning", "On-prem Deployment", "24/7 Priority SLA"], "accent": "purple", "popular": False},
                ],
                "payment_method": {"cardholder": "Durga Prasad", "last4": "4920", "expiry": "12/28", "label": "PRIME CARD"},
                "invoices": [
                    {"date": "Apr 01, 2026", "amount": "$1,240.20", "status": "Paid", "invoice_id": "INV-2026-001"},
                    {"date": "Mar 01, 2026", "amount": "$940.50", "status": "Paid", "invoice_id": "INV-2026-002"},
                    {"date": "Feb 01, 2026", "amount": "$1,120.00", "status": "Paid", "invoice_id": "INV-2026-003"},
                ],
            }
        )

    if await db.playground.count_documents({}) == 0:
        await db.playground.insert_one(
            {
                "providers": {
                    "llm": ["OpenAI GPT-4 Turbo", "Anthropic Claude 3", "Mistral Large"],
                    "stt": ["Deepgram Nova-2", "OpenAI Whisper", "AssemblyAI"],
                    "tts": ["ElevenLabs V2", "Play.ht Pro", "Google WaveNet"],
                }
            }
        )

    if await db.chat_sessions.count_documents({}) == 0:
        await db.chat_sessions.insert_one(
            {
                "session_id": "seed-session",
                "title": "Customer Support Bot",
                "last_message": "How can I assist you today?",
                "updated_at": datetime.utcnow().isoformat(),
                "messages": [
                    {
                        "id": "1",
                        "role": "assistant",
                        "content": "Hello! I am your AI assistant. How can I help you today?",
                        "timestamp": "10:00 AM",
                    }
                ],
            }
        )
