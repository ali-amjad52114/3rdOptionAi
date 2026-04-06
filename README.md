<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Third Option AI 🧠 

**The Y Combinator Application Repository**

> *Third Option AI is a decision-making co-pilot that helps high-performers break deadlocks by generating intelligent, lateral alternative strategies to binary choices.*

[**Live Demo (AI Studio)**](https://ai.studio/apps/drive/19PJdzoiWfOnQFy99Wxs5bt9cmESWFvY3)

---

## 🛑 The Problem
High-stakes decisions often feel like a trap: "Should I do A or B?" This binary framing (the "Binary Trap") artificially limits our options, forcing us into compromises and creating decision paralysis. When the stakes are high, settling for the lesser of two evils results in suboptimal outcomes.

## 💡 The Solution
**Third Option AI** leverages lateral thinking and Google's Gemini API to introduce a structured "Option C" into any complex dilemma. By analyzing constraints (budget, timeframe, location, and nuance), the platform identifies blind spots and provides actionable, risk-assessed alternatives. 

## ✨ Key Features
- **Intelligent Lateral Thinking:** Transforms "either/or" scenarios into creative, viable alternatives.
- **Context-Aware Recommendations:** Factors in real-world constraints like timeframes and budgets for realistic outputs.
- **Risk Assessment:** Every generated strategy includes an analysis of potential risks and actionable "first logical steps."
- **Premium User Experience:** A hyper-polished, glassmorphism-inspired UI designed for maximum clarity and minimal cognitive load.
- **Dilemma History & Analytics:** Saves robust analytics on your decision-making workflows securely to local storage.

## 🛠 Tech Stack
We built this with speed, scale, and top-tier user experience in mind:
- **Frontend Stack**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (customized with ambient mesh gradients and advanced glassmorphism)
- **AI Core**: `@google/genai` integrating directly with Google's foundation models.
- **Architecture**: Client-side resilient storage architectures for immediate zero-latency interaction history.

## 🚀 Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ali-amjad52114/3rdOptionAi.git
   cd 3rdOptionAi
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure the environment:**
   Create a `.env.local` file and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key
   ```
   *(Note: Ensure your environment variable prefix matches your configuration)*
4. **Run the development server:**
   ```bash
   npm run dev
   ```

---
*Built to break deadlocks. Designed for Y Combinator.*
