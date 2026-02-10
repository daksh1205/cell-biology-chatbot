'use client';

import { Sparkles } from 'lucide-react';

interface SuggestedQuestionsProps {
    onQuestionClick: (question: string) => void;
}

const suggestedQuestions = [
    "What is a cell? 🧬",
    "What's the difference between plant and animal cells? 🌱",
    "Tell me about cell organelles 🏭",
    "What are prokaryotic cells? 🦠",
    "How do cells work together? 🤝",
    "Quiz me on cells! 🎯",
];

export default function SuggestedQuestions({ onQuestionClick }: SuggestedQuestionsProps) {
    return (
        <div className="py-6 px-4 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-2 mb-4 justify-center">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    <h3 className="text-sm font-semibold text-gray-700">
                        Try asking about:
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {suggestedQuestions.map((question, index) => (
                        <button
                            key={index}
                            onClick={() => onQuestionClick(question)}
                            className="px-4 py-3 bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 border-2 border-gray-200 hover:border-blue-300 rounded-xl text-sm text-gray-700 hover:text-blue-700 transition-all transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md text-left font-medium"
                        >
                            {question}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
