import ChatMessage from "./ChatMessage";
import type { Message } from "../../types/chat";

interface ChatWindowProps{
    messages:Message[];
}



export default function ChatWindow({messages}:ChatWindowProps){
    return (
        <section className="flex min-h-0 flex-1 flex-col">
           {/* header  */}
            <header className="flex h-16 shrink-0 items-center border-b border-gray-800 px-6">
                    <div>
                        <h2 className="font-semibold"> Resume Discussion</h2>
                        <p className="text-xs text-gray-500">
                            Ask Question about your resume
                        </p>
                    </div>
            </header>

            {/* messages  */}

            <div className="flex-1 overflow-y-auto">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-6 py-8">
                    {
                        messages.map((message, index)=>(
                            <ChatMessage
                            key={index}
                            role={message.role}
                            content={message.content}
                            />
                        ))
                    }
                </div>

            </div>
        </section>
    );
}