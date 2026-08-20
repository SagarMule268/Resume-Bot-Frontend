import { Sparkles, MessageSquareCheck } from "lucide-react";
import type { ChatSession } from "../../types/session";

interface SidebarProps {
    sessions: ChatSession[];
    activeSessionId: string | null;
    onNewChat: () => void;
    onSelectSession: (sessionId: string) => void;

}
export default function SideBar({
    sessions,
    activeSessionId,
    onNewChat,
    onSelectSession,
}: SidebarProps) {
    return (
        <aside className="flex w-72 shrink-0 flex-col bg-gray-950 transition-all duration-300 relative z-20 border-r border-gray-900/50 shadow-[4px_0_24px_rgba(0,0,0,0.5)]" >
            <div className="flex h-16 items-center gap-3 border-b border-gray-800 px-5" >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg ring-1 ring-white/10">
                    <Sparkles size={22} className="animate-pulse" />
                </div>

                <div>
                    <h1 className="font-semibold"> ResumeMind AI</h1>
                    <p className="text-xs text-gray-400">Sagar's AI Career Assistant </p>
                </div>
            </div>
            {/* New Chat    */}

            <div className="p-4" >
                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-950 transition-all hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] active:scale-95 duration-200"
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
                    sessions.map((session) => (
                        <button
                            key={session.id}
                            onClick={() => onSelectSession(session.id)}
                            className={`w-full rounded-xl px-4 py-3 mb-1 text-left text-sm transition-all duration-200 flex items-center gap-3 ${activeSessionId === session.id ? "bg-indigo-600/10 text-indigo-400 font-medium ring-1 ring-indigo-500/20 shadow-sm" : "text-gray-400 hover:bg-gray-900 hover:text-gray-200"}`}
                        >
                            <span className={activeSessionId === session.id ? 'opacity-100' : 'opacity-0'}>•</span> {session.title}
                        </button>

                    ))
                }


            </div>


        </aside>
    )
}