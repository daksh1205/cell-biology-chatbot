'use client';

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/lib/types';
import MessageBubble from '@/components/MessageBubble';
import InputArea from '@/components/InputArea';
import SuggestedQuestions from '@/components/SuggestedQuestions';
import LoadingIndicator from '@/components/LoadingIndicator';

export default function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive or loading state changes
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    // Add initial greeting
    useEffect(() => {
        if (messages.length === 0) {
            setMessages([
                {
                    role: 'assistant',
                    content: "Hello! 👋 I'm your Cell Biology tutor!\n\nI'm here to help you learn all about cells in a fun and easy way. You can ask me anything about cells, cell parts, different types of cells, and how they work.\n\nWhat would you like to learn about today?",
                    timestamp: new Date(),
                },
            ]);
        }
    }, []);

    const sendMessage = async (messageText?: string) => {
        const textToSend = messageText || input.trim();

        if (!textToSend || isLoading) return;

        // Clear input and error
        setInput('');
        setError(null);

        // Add user message
        const userMessage: Message = {
            role: 'user',
            content: textToSend,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);

        try {
            // Call API
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: textToSend,
                    conversationHistory: messages,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Failed to get response');
            }

            // Add AI response
            const aiMessage: Message = {
                role: 'assistant',
                content: data.response,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiMessage]);
        } catch (err: any) {
            console.error('Error sending message:', err);
            setError(err.message || 'Something went wrong. Please try again!');

            // Add error message to chat
            const errorMessage: Message = {
                role: 'assistant',
                content: `Sorry, something went wrong. Please try again! 🔄`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestedQuestion = (question: string) => {
        sendMessage(question);
    };

    // Only show suggestions when there's only the welcome message
    const showSuggestions = messages.filter((m) => m.role === 'user').length === 0 && !isLoading;

    return (
        <div className="flex flex-col h-screen bg-[#F5F5F7]">
            {/* Header */}
            <header className="bg-white border-b border-[#E5E5E7] sticky top-0 z-10">
                <div className="w-full px-6 md:px-8 lg:px-12 py-5 text-center">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex items-center justify-center gap-3 mb-1">
                            <span className="text-[36px]">🔬</span>
                            <h1 className="text-[28px] font-semibold text-[#1D1D1F]">
                                Cell Biology Tutor
                            </h1>
                        </div>
                        <p className="text-[15px] text-[#6E6E73]">
                            Learn about cells in a fun, interactive way
                        </p>
                    </div>
                </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="w-full px-6 md:px-8 lg:px-12 py-6 pb-32">
                    <div className="max-w-5xl mx-auto space-y-6">
                        {messages.map((message, index) => (
                            <MessageBubble key={index} message={message} />
                        ))}

                        {/* Loading Indicator */}
                        {isLoading && <LoadingIndicator />}

                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Suggested Questions (show only initially) */}
                {showSuggestions && (
                    <SuggestedQuestions onQuestionClick={handleSuggestedQuestion} />
                )}
            </div>

            {/* Error Display */}
            {error && (
                <div className="w-full px-6 md:px-8 lg:px-12 pt-6 pb-40">
                    <div className="max-w-5xl mx-auto">
                        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-2 text-sm text-red-700">
                            {error}
                        </div>
                    </div>
                </div>
            )}

            {/* Input Area */}
            <InputArea
                input={input}
                setInput={setInput}
                onSend={() => sendMessage()}
                isLoading={isLoading}
            />
        </div>
    );
}