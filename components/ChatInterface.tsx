'use client';

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/lib/types';
import MessageBubble from '@/components/MessageBubble';
import InputArea from '@/components/InputArea';
import SuggestedQuestions from '@/components/SuggestedQuestions';
import { Microscope, AlertCircle } from 'lucide-react';

export default function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Add initial greeting
    useEffect(() => {
        if (messages.length === 0) {
            setMessages([
                {
                    role: 'assistant',
                    content: "Hello! 👋 I'm your Cell Biology tutor! I'm here to help you learn all about cells in a fun and easy way.\n\nYou can ask me anything about cells, cell parts, different types of cells, and how they work. I can also quiz you to test your knowledge!\n\nWhat would you like to learn about today? 🔬",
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
                content: `Oops! ${err.message || 'Something went wrong. Please try again!'} 😅`,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestedQuestion = (question: string) => {
        // Remove emoji from question for cleaner input
        const cleanQuestion = question.replace(/[🧬🌱🏭🦠🤝🎯]/g, '').trim();
        sendMessage(cleanQuestion);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <Microscope className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Cell Biology Tutor
                            </h1>
                            <p className="text-xs text-gray-600">
                                Learn about cells in a fun way! 🔬
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto px-4 py-6">
                    {messages.map((message, index) => (
                        <MessageBubble key={index} message={message} />
                    ))}

                    {/* Loading Indicator */}
                    {isLoading && (
                        <div className="flex gap-3 mb-4">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                                <Microscope className="w-5 h-5 text-white" />
                            </div>
                            <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-md border border-gray-100">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions (show only when no user messages yet) */}
                {messages.filter((m) => m.role === 'user').length === 0 && !isLoading && (
                    <SuggestedQuestions onQuestionClick={handleSuggestedQuestion} />
                )}
            </div>

            {/* Error Display */}
            {error && (
                <div className="max-w-4xl mx-auto px-4 pb-2">
                    <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2 flex items-center gap-2 text-sm text-red-700">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{error}</span>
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
