# 🎙️ AI Core - Premium Voice & Chat SaaS Platform

Welcome to the **AI Core**! This is a production-ready Next.js 14 UI designed for building high-performance AI platforms featuring both sophisticated chatbots and low-latency voice-bot capabilities.

## ✨ Features

- **Dashboard**: Advanced usage tracking and cost breakdowns with Recharts.
- **Chat Interface**: A streamlined, modern chatbot with real-time response simulations and markdown support.
- **Voicebot Interface**: Real-time voice interaction UI inspired by LiveKit, featuring custom waveform animations and transcriptions.
- **API Management**: Secure masked key management for LLM (GPT, Claude), STT (Deepgram), and TTS (ElevenLabs).
- **Billing & Payments**: Comprehensive consumption monitoring and subscription plan management.
- **Team management**: Role-based access control (RBAC) and seat invitation workflows.
- **Bot Persona**: Fine-tune agent behavior, voice profiles, and knowledge base contexts.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Charts**: [Recharts](https://recharts.org/)
- **Formatting**: [React Markdown](https://github.com/remarkjs/react-markdown)

## 🚀 Getting Started

1.  **Clone the project**:
    ```bash
    cd chatvoicebot
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run in development**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 🎨 Design System

We used a **Zinc** based dark mode palette with the following highlights:
- **Soft Shadows**: subtle depth for cards and sections.
- **Glassmorphism**: Backdrop blur effects for sidebars and headers.
- **Inter Font**: High-readability typography for professional tools.
- **Animations**: Custom CSS keyframes for voice waveform and loading states.

## 📁 Project Structure

```text
├── src/
│   ├── app/           # App router pages (dashboard, chatbot, voicebot, etc.)
│   ├── components/    # Reusable UI components (Sidebar)
│   ├── lib/           # Utils (cn) and Global State (Zustand)
│   └── styles/        # Global CSS + Tailwind
├── tailwind.config.js # Design tokens
└── next.config.js     # Framework config
```

Developed with ❤️ for high-performance AI startups.
