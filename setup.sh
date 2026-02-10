#!/bin/bash

# Cell Biology Chatbot - Quick Setup Script
# This script helps you set up the chatbot for local development

echo "🔬 Cell Biology Chatbot - Quick Setup"
echo "======================================"
echo ""

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "✓ .env.local file already exists"
else
    echo "Creating .env.local file..."
    cp .env.local.example .env.local
    echo "⚠️  IMPORTANT: Please edit .env.local and add your Gemini API key"
    echo ""
    echo "To get your API key:"
    echo "1. Visit https://makersuite.google.com/app/apikey"
    echo "2. Create a new API key"
    echo "3. Copy it and paste it in .env.local"
    echo ""
    read -p "Press Enter after you've added your API key to .env.local..."
fi

echo ""
echo "Installing dependencies..."
npm install

echo ""
echo "✓ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "  - README.md - Setup and usage guide"
echo "  - DEPLOYMENT.md - How to deploy to Vercel"
echo "  - STUDENT_GUIDE.md - Guide for students"
echo ""
echo "Happy learning! 🎉"
