import MainLayout from "../layouts/MainLayout";
import SideBar from "../components/sidebar/SideBar";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";
import { useChat } from "../hooks/useChat";
import { useSessions } from "../hooks/useSessions";
export default function ChatPage() {
  const {sessions, addSession} = useSessions();

  const {
    messages,
    sendMessage,
    isLoading,
    sessionId
  }= useChat();

   async function handleNewChat() {
    const session = await addSession();
    console.log("Credted session: ",session.id);
    //  need useChat connection

   } 

   function handleSelectSession(selectedSessionId:string){
        console.log("selected:",selectedSessionId)
   }


  
  return (
    <MainLayout sidebar={
    <SideBar
      sessions={sessions}
      activeSessionId={sessionId}
      onNewChat={handleNewChat}
      onSelectSession={handleSelectSession}
    />}>
      <ChatWindow messages={messages} />

      <ChatInput
        onSend={sendMessage}
        disabled={isLoading}
      />
    </MainLayout>
  );
}