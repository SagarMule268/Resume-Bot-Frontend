import { FileText, MessageSquareCheck } from "lucide-react";
import type { ChatSession } from "../../types/session";

interface SidebarProps{
    sessions:ChatSession[];
    activeSessionId:string|null;
    onNewChat:()=>void;
    onSelectSession:(sessionId: string) => void ;

}
export default function SideBar({
    sessions,
    activeSessionId,
    onNewChat,
    onSelectSession,
}:SidebarProps) {
    return (
        <aside className="flex w-72 shrink-0 flex-col border-r border-gray-800 bg-gray-900" >
            <div className="flex h-16 items-center gap-3 border-b border-gray-800 px-5" >

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-950">
                    <FileText size={20} />
                </div>

                <div>
                    <h1 className="font-semibold">Sagar's</h1>
                    <p className="text-xs text-gray-400">AI Assistant</p>
                </div>
                </div>
                {/* New Chat    */}

                <div className="p-4" >
                    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-gray-950 transitionhover:bg-gray-200 " 
                    onClick={onNewChat} 
                    >
                        <MessageSquareCheck size={18} />
                        New Chat
                    </button>
                </div>
                {/* conversations */}

                <div className="flex-1 overflow-y-auto px-3" >
                    <p className="px-2 py-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                        Conversations
                    </p>
                    {
                        sessions.map((session)=>(
                            <button
                            key={session.id}
                            onClick={()=>onSelectSession(session.id)}
                            className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition ${activeSessionId === session.id ? "bg-gray-800 text-white" : "text-gray-400 hover:bg-gray-800/60 hover:text-gray-200"}`}
                            >
                                {session.title}
                            </button>

                        ))
                    }

                   
                </div>
               
            
        </aside>
    )
}