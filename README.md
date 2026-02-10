# Cell Biology Learning Chatbot

An AI-powered educational chatbot that helps school children (ages 8-14) learn about cell biology through interactive conversations.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone or navigate to the project**
```bash
cd cell-biology-chatbot
```

2. **Install dependencies** (already done if you just created the project)
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
cell-biology-chatbot/
├── app/
│   ├── page.tsx              # Main chat interface
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── chat/
│           └── route.ts      # Gemini API integration
├── components/
│   ├── ChatInterface.tsx     # Main chat component
│   ├── MessageBubble.tsx     # Message display
│   ├── InputArea.tsx         # Input field
│   └── SuggestedQuestions.tsx # Quick start questions
├── lib/
│   ├── knowledgeBase.ts      # Cell biology content
│   ├── systemPrompt.ts       # AI behavior configuration
│   └── types.ts              # TypeScript types
└── .env.local                # Environment variables (create this)
```

## 🎯 Features

- ✅ AI tutor specialized in cell biology
- ✅ Age-appropriate explanations (8-14 years)
- ✅ Interactive quiz mode
- ✅ Conversation context memory
- ✅ Mobile-responsive design
- ✅ Suggested starter questions
- ✅ Safe content (only from provided knowledge base)

## 🧪 Example Questions

Try asking:
- "What is a cell?"
- "What's the difference between plant and animal cells?"
- "Tell me about cell organelles"
- "What are prokaryotic cells?"
- "Quiz me on cells!"

## 🚀 Deployment to Vercel

1. **Push to GitHub** (if not already done)
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variable: `GEMINI_API_KEY`
   - Deploy!

## 🔧 Configuration

### Gemini API Settings
Located in `app/api/chat/route.ts`:
- Model: `gemini-1.5-flash`
- Max tokens: 500
- Temperature: 0.7

### Customization
- **Knowledge Base**: Edit `lib/knowledgeBase.ts`
- **System Prompt**: Modify `lib/systemPrompt.ts`
- **Styling**: Update `app/globals.css` and component styles

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini 1.5 Flash API
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🛡️ Safety Features

- Only answers questions from the provided knowledge base
- Gracefully handles out-of-scope questions
- No external knowledge or hallucinations
- Age-appropriate content filtering

## 📝 License

MIT

## 🤝 Contributing

This is an educational project. Feel free to fork and customize for your own use!

---

**Made with ❤️ for young learners exploring the amazing world of cells!** 🔬
