'use client';

interface SuggestedQuestionsProps {
    onQuestionClick: (question: string) => void;
}

const suggestedQuestions = [
    { emoji: '🔬', text: 'What is a cell?' },
    { emoji: '🌱', text: 'Plant vs Animal cells' },
    { emoji: '⚙️', text: 'Cell organelles' },
    { emoji: '🦠', text: 'Prokaryotic cells' },
    { emoji: '🤝', text: 'How cells work together' },
    { emoji: '🎯', text: 'Quiz me!' },
];

export default function SuggestedQuestions({ onQuestionClick }: SuggestedQuestionsProps) {
    return (
        <div className="py-6 px-6">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-4">
                    <p className="text-[13px] font-medium text-[#6E6E73]">
                        Try asking about:
                    </p>
                </div>

                {/* Grid of suggestions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {suggestedQuestions.map((question, index) => (
                        <button
                            key={index}
                            onClick={() => onQuestionClick(question.text)}
                            className="flex items-center gap-2 px-5 py-3 bg-white border border-[#E5E5E7] rounded-full text-left text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] hover:border-[#D1D1D6] hover:shadow-md transition-all active:scale-95"
                        >
                            <span className="text-[18px]">{question.emoji}</span>
                            <span>{question.text}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
