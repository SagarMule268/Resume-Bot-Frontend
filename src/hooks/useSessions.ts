import { useEffect, useState } from "react";
import { createSession, getSessions, deleteSession } from "../api/sessions";
import type { ChatSession } from "../types/session";

export function useSessions() {
    const [sessions, setSessions] = useState<ChatSession[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadSession() {
            try {
                const data = await getSessions();
                setSessions(data);
            } catch (error) {
                console.error("error to load sessions: ", error);
            } finally {
                setIsLoading(false)
            }
        }

        loadSession()
    }, []);

    async function addSession() {
        const session = await createSession();
        setSessions((previous) => [
            session,
            ...previous,
        ]);

        return session;
    }

    async function removeSession(sessionId: string) {
        await deleteSession(sessionId);
        setSessions((prev) =>
            prev.filter((session) => session.id !== sessionId)
        );

    }

    async function refreshSessions() {
        const data = await getSessions();

        setSessions(data);
    }

    return {
        sessions,
        isLoading,
        addSession,
        removeSession,
        refreshSessions
    }
}