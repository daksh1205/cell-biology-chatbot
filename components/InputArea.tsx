'use client';

import { Send, Loader2 } from 'lucide-react';
import { KeyboardEvent } from 'react';

interface InputAreaProps {
    input: string;
    setInput: (value: string) => void;
    onSend: () => void;
    isLoading: boolean;
}

export default function InputArea({ input, setInput, onSend, isLoading }: InputAreaProps) {
    const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (input.trim() && !isLoading) {
                onSend();
            }
        }
    };

    return (
        <div className="border-t border-gray-200 bg-white p-4">
            <div className="max-w-4xl mx-auto flex gap-3 items-end">
                {/* Input Field */}
                <div className="flex-1 relative">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Ask me about cells... 🔬"
                        disabled={isLoading}
                        rows={1}
                        className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none resize-none disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors text-[15px]"
                        style={{
                            minHeight: '48px',
                            maxHeight: '120px',
                        }}
                    />
                </div>

                {/* Send Button */}
                <button
                    onClick={onSend}
                    disabled={!input.trim() || isLoading}
                    className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-lg disabled:shadow-none"
                    aria-label="Send message"
                >
                    {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <Send className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Helper Text */}
            <div className="max-w-4xl mx-auto mt-2 text-xs text-gray-500 text-center">
                Press Enter to send, Shift+Enter for new line
            </div>
        </div>
    );
}
