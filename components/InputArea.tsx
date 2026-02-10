'use client';
import { Send } from 'lucide-react';
import { KeyboardEvent, useRef, useEffect } from 'react';

interface InputAreaProps {
    input: string;
    setInput: (value: string) => void;
    onSend: () => void;
    isLoading: boolean;
}

export default function InputArea({ input, setInput, onSend, isLoading }: InputAreaProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [input]);

    const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (input.trim() && !isLoading) {
                onSend();
            }
        }
    };

    return (
        <div className="bg-white/80 backdrop-blur-xl border-t border-[#E5E5E7] p-6 pb-10">
            <div className="max-w-3xl mx-auto">
                <div
                    className="flex items-center gap-4 bg-white rounded-[28px] border-2 border-[#E5E5E7] transition-all focus-within:border-[#007AFF] focus-within:shadow-lg"
                    style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', padding: '8px 12px 8px 20px' }}
                >
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Ask me about cells..."
                        rows={1}
                        className="flex-1 bg-transparent resize-none text-[17px] leading-relaxed max-h-[200px] min-h-[48px] text-[#1D1D1F] placeholder-[#86868B]"
                        style={{
                            WebkitTapHighlightColor: 'transparent',
                            padding: '12px 0',
                            margin: 0,
                            border: 'none',
                            outline: 'none',
                            boxShadow: 'none'
                        }}
                        disabled={isLoading}
                    />
                    <button
                        onClick={onSend}
                        disabled={!input.trim() || isLoading}
                        className={`h-12 w-12 flex items-center justify-center rounded-full transition-all flex-shrink-0 ${!input.trim() || isLoading
                                ? 'bg-transparent cursor-not-allowed'
                                : 'bg-[#007AFF] hover:bg-[#0066CC] active:scale-95'
                            }`}
                    >
                        <Send
                            size={36}
                            className={!input.trim() || isLoading ? 'text-[#D1D1D6]' : 'text-white'}
                            strokeWidth={2}
                            fill="none"
                        />
                    </button>
                </div>
                <div className="text-center mt-4">
                    <span className="inline-block bg-[#F2F2F7] text-[#86868B] text-[11px] px-4 py-1.5 rounded-full font-semibold uppercase tracking-wider">
                        Next Generation Biology Tutor
                    </span>
                </div>
            </div>
        </div>
    );
}