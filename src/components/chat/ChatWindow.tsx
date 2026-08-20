import ChatMessage from "./ChatMessage";
import type { Message } from "../../types/chat";
import { useEffect, useRef } from "react";

interface ChatWindowProps {
    messages: Message[];
}



export default function ChatWindow({ messages }: ChatWindowProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <section className="flex min-h-0 flex-1 flex-col">
            {/* header  */}
            <header className="flex h-16 shrink-0 items-center px-6 border-b border-gray-800/50 bg-gray-900/40 backdrop-blur-xl sticky top-0 z-10 shadow-sm">
                <div>
                    <h2 className="font-semibold"> Resume Discussion</h2>
                    <p className="text-xs text-gray-500">
                        
                    </p>
                </div>
            </header>

            {/* messages  */}

            <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8 pb-32">
                    {
                        messages.map((message, index) => (
                            <ChatMessage
                                key={index}
                                role={message.role}
                                content={message.content}
                                structured={message.structured}
                            />
                        ))
                    }
                    <div ref={messagesEndRef} />
                </div>

            </div>
        </section>
    );
}