import StructuredContent from "./StructuredContent";
import type { Message } from "../../types/chat";

interface ChatMessageProps {
    role: Message["role"];
    content: string;
    structured?: Message["structured"];
}

export default function ChatMessage({
    role,
    content,
    structured,
}: ChatMessageProps) {
    const isUser = role === "user";

    return (
        <div
            className={`flex w-full animate-in fade-in zoom-in-95 duration-300 ease-out ${isUser ? "justify-end" : "justify-start"
                }`}
        >
            <div
                className={`max-w-[85%] sm:max-w-2xl px-5 py-4 text-[15px] leading-relaxed shadow-sm transition-all ${isUser
                        ? "bg-indigo-600 text-white rounded-3xl rounded-tr-sm bg-gradient-to-br from-indigo-500 to-indigo-600"
                        : "bg-gray-800 text-gray-100 rounded-3xl rounded-tl-sm ring-1 ring-gray-700/50 shadow-gray-950/20 shadow-xl border border-gray-700/30"
                    }`}
            >
                <div>{content}</div>

                {structured && (
                    <StructuredContent
                        response={structured}
                    />
                )}
            </div>
        </div>
    );
}