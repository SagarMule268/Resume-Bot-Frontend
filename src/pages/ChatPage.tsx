import MainLayout from "../layouts/MainLayout";
import SideBar from "../components/sidebar/SideBar";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";
import { useChat } from "../hooks/useChat";
import { useSessions } from "../hooks/useSessions";
import { useEffect, useRef, useState } from "react";
export default function ChatPage() {

  const {
    sessions,
    addSession,
    isLoading: isSessionsLoading,
    refreshSessions
  }
    = useSessions();
  const initializationStarted = useRef(false);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)

  useEffect(() => {
    if (initializationStarted.current || isSessionsLoading) {
      return;
    }

    initializationStarted.current = true;
    async function initializeChat() {

      if (sessions.length > 0) {

        if (!activeSessionId) {
          setActiveSessionId(
            sessions[0].id
          );
        }

        return;
      }

      try {

        const session = await addSession();

        setActiveSessionId(
          session.id
        );

      } catch (error) {

        console.error(
          "Failed to initialize chat:",
          error
        );

      }

    }

    if (!isSessionsLoading) {
      initializeChat();
    }

  }, [
    sessions,
    activeSessionId,
    isSessionsLoading,
  ]);


  const {
    messages,
    sendMessage,
    isLoading,
  } = useChat({ sessionId: activeSessionId , onMessageComplete:refreshSessions });


  async function handleNewChat() {
    try {
      const session = await addSession();
      setActiveSessionId(session.id);
      console.log("Credted session: ", session.id);

    } catch (error) {
      console.error("Failed to create session:", error)
    }

  }

  function handleSelectSession(sessionId: string) {
    console.log("switch session: ", sessionId);
    
    setActiveSessionId(sessionId);
  }




  return (
    <MainLayout sidebar={
      <SideBar
        sessions={sessions}
        activeSessionId={activeSessionId}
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