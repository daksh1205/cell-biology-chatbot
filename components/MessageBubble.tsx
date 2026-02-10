'use client';

import { Message } from '@/lib/types';
import ReactMarkdown from 'react-markdown';

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === 'user';

    return (
        <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
            <div
                className={isUser ? 'bg-[#007AFF] text-white shadow-xl' : 'bg-white text-[#1D1D1F] shadow-md border border-[#E5E5E7]'}
                style={{
                    maxWidth: '80%',
                    minWidth: isUser ? '100px' : 'none',
                    padding: '12px 16px',
                    borderRadius: isUser ? '32px 32px 6px 32px' : '32px 32px 32px 0px',
                    wordBreak: 'break-word',
                    fontSize: '19px',
                    lineHeight: '1.6',
                    boxSizing: 'border-box',
                    fontWeight: isUser ? '500' : '400',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    marginBottom: '16px'
                }}
            >
                {isUser ? (
                    <div style={{ textAlign: 'center', width: '100%' }}>
                        {message.content}
                    </div>
                ) : (
                    <div className="prose prose-md max-w-none">
                        <ReactMarkdown
                            components={{
                                p: ({ ...props }) => <p style={{ margin: '0 0 12px 0' }} {...props} />,
                                ul: ({ ...props }) => <ul style={{ margin: '0 0 12px 28px', listStyleType: 'disc' }} {...props} />,
                                ol: ({ ...props }) => <ol style={{ margin: '0 0 12px 28px', listStyleType: 'decimal' }} {...props} />,
                                li: ({ ...props }) => <li style={{ marginBottom: '8px' }} {...props} />,
                                strong: ({ ...props }) => <strong style={{ fontWeight: '700', color: '#1D1D1F' }} {...props} />,
                                h1: ({ ...props }) => <h1 style={{ fontSize: '26px', fontWeight: '800', margin: '20px 0 10px 0', color: '#1D1D1F' }} {...props} />,
                                h2: ({ ...props }) => <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '18px 0 8px 0', color: '#1D1D1F' }} {...props} />,
                                code: ({ inline, ...props }: any) =>
                                    inline ?
                                        <code style={{ background: '#F2F2F7', padding: '4px 8px', borderRadius: '8px', fontSize: '17px', color: '#007AFF', fontWeight: '600' }} {...props} /> :
                                        <code style={{ display: 'block', background: '#F2F2F7', padding: '20px', borderRadius: '16px', margin: '16px 0', overflowX: 'auto', fontSize: '15px' }} {...props} />
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>
                    </div>
                )}
            </div>
        </div>
    );
}
