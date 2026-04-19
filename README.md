# 📚 Nodex

Nodex is a modern, beautifully designed study companion and productivity dashboard built with React. It provides students with a powerful suite of tools including subject tracking, detailed task management, progress analytics, adaptive revision lists, and a built-in AI tutor powered by Groq's blazing-fast inference API.

## ✨ Features

- **📊 Comprehensive Dashboard:** Get a bird's-eye view of your study schedule, progress, and pending tasks.
- **📚 Subject & Task Management:** Organize your curriculum meticulously down to individual chapters and topics.
- **🔄 Revision Tracking:** Never forget past material with integrated revision tracking workflows.
- **📈 Live Analytics:** Visualize your study habits and progress using beautiful, responsive charts.
- **🤖 Built-in AI Tutor:** Leverage the heavily optimized Llama-3 model natively inside your app via the Groq API for instant, low-latency study assistance.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v7
- **Icons & UI:** Lucide React, Recharts, React Toastify
- **AI Integration:** Groq API + Axios

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js initialized.

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/RanojjoyC/Nodex.git
   cd Nodex
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Nodex handles AI features seamlessly but requires a Groq API key for inference. Create a local `.env` file in the root directory and add your key:
   ```env
   VITE_GROQ_API_KEY="your_groq_api_key_here"
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the localhost link provided in your terminal (usually `http://localhost:5173`).

## 📁 Project Structure

```text
src/
├── assets/         # Static global assets
├── components/     # Reusable UI components (Cards, Charts, Search)
├── context/        # Global React Context providers for state
├── hooks/          # Custom operational hooks (Progress, Tasks, Subjects)
├── pages/          # Primary route views (Dashboard, Revision, AI Tools, etc.)
├── services/       # External service utilities (e.g., aiService.js)
└── utils/          # General helper operations
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📄 License
This project is currently unlicensed.
