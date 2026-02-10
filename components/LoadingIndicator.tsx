'use client';

export default function LoadingIndicator() {
    return (
        <div className="flex justify-start mb-10 animate-fadeIn">
            <div
                className="bg-white border-2 border-[#007AFF]/10 shadow-2xl rounded-[32px_32px_32px_8px]"
                style={{ padding: '28px 40px' }}
            >
                <div className="flex gap-4 items-center">
                    <div className="flex gap-2">
                        <div className="w-4 h-4 bg-[#007AFF] rounded-full animate-bounce shadow-sm" style={{ animationDelay: '-0.32s' }}></div>
                        <div className="w-4 h-4 bg-[#007AFF] rounded-full animate-bounce shadow-sm" style={{ animationDelay: '-0.16s' }}></div>
                        <div className="w-4 h-4 bg-[#007AFF] rounded-full animate-bounce shadow-sm"></div>
                    </div>
                    <span className="ml-2 text-[19px] font-bold text-[#007AFF] tracking-tight">
                        Tutor is thinking...
                    </span>
                </div>
            </div>
        </div>
    );
}
