export interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp?: Date;
}

export interface ChatResponse {
    response: string;
    success: boolean;
    error?: string;
}

export interface GeminiMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}
