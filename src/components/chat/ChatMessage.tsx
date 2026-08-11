interface ChatMessageProps {
    role: "user" | "assistant";
    content:string
}

export default function ChatMessage({role, content}:ChatMessageProps){
    const isUser = role === "user";
    return(
        <div className={`flex w-full ${isUser? "justify-end" : "justify-start"}`}>
            <div
                className={`max-w-3xl rounded-2xl px-4 py-3 text-sm leading-6 ${isUser ? "bg-white text-gray-950": "bg-gray-800 text-gray-100"}`}
            >
                {content}
            </div>
        </div>
    );
}