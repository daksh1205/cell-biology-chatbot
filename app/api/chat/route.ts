import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import { buildSystemPrompt } from '@/lib/systemPrompt';
import { Message, GeminiMessage } from '@/lib/types';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

/**
 * POST /api/chat
 * 
 * Handles chat messages and returns AI responses using Gemini API
 */
export async function POST(req: NextRequest) {
    try {
        // Parse request body
        const body = await req.json();
        const { message, conversationHistory } = body as {
            message: string;
            conversationHistory: Message[];
        };

        // Validate input
        if (!message || typeof message !== 'string' || message.trim().length === 0) {
            return NextResponse.json(
                { error: 'Message is required and must be a non-empty string', success: false },
                { status: 400 }
            );
        }

        // Check API key
        if (!process.env.GEMINI_API_KEY) {
            console.error('GEMINI_API_KEY is not configured');
            return NextResponse.json(
                { error: 'API configuration error. Please contact support.', success: false },
                { status: 500 }
            );
        }

        // Initialize the model with system instruction
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            systemInstruction: buildSystemPrompt(),
        });

        // Format conversation history for Gemini
        // Filter to only include valid user/assistant messages and ensure first message is from user
        const formattedHistory: GeminiMessage[] = conversationHistory
            .filter((msg) => msg.role === 'user' || msg.role === 'assistant')
            .map((msg) => ({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }],
            }));

        // Ensure history starts with a user message (Gemini requirement)
        // If history starts with a model message, remove it
        while (formattedHistory.length > 0 && formattedHistory[0].role === 'model') {
            formattedHistory.shift();
        }

        // Start chat with history
        const chat = model.startChat({
            history: formattedHistory,
            generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.7,
                topP: 0.9,
                topK: 40,
            },
        });

        // Send message and get response
        const result = await chat.sendMessage(message);
        const response = result.response.text();

        // Return successful response
        return NextResponse.json({
            response,
            success: true,
        });

    } catch (error: any) {
        console.error('Chat API Error:', error);

        // Handle specific error types
        if (error.status === 429) {
            return NextResponse.json(
                {
                    error: 'Too many requests. Please wait a moment and try again! 🕐',
                    success: false
                },
                { status: 429 }
            );
        }

        if (error.status === 401 || error.status === 403) {
            return NextResponse.json(
                {
                    error: 'API authentication error. Please check your API key configuration.',
                    success: false
                },
                { status: 500 }
            );
        }

        if (error.message?.includes('API key')) {
            return NextResponse.json(
                {
                    error: 'API key error. Please ensure your Gemini API key is properly configured.',
                    success: false
                },
                { status: 500 }
            );
        }

        // Generic error
        return NextResponse.json(
            {
                error: 'Oops! Something went wrong. Please try again! 🔄',
                success: false
            },
            { status: 500 }
        );
    }
}

// Optional: Add GET handler to check API health
export async function GET() {
    return NextResponse.json({
        status: 'ok',
        message: 'Cell Biology Chatbot API is running',
        hasApiKey: !!process.env.GEMINI_API_KEY,
    });
}
