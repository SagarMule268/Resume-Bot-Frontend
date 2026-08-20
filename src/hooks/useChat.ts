import { useEffect, useState } from "react";

import type { Message } from "../types/chat";
import { getSessionMessages } from "../api/sessions";
import ChatService from "../services/ChatService";
interface UseChatOptions {
    sessionId: string | null;
    onMessageComplete?: () => void;
}


function createMessageId(): string {
    return crypto.randomUUID();
}


export function useChat({ sessionId, onMessageComplete }: UseChatOptions) {

    const [messages, setMessages] = useState<Message[]>([{
        id: createMessageId(),
        role: "assistant",
        content: "Hello! I'm Sagar's AI assistant ,ASk me anything about sagar."
    }]);


    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!sessionId) {
            setMessages([])
            return;

        }

        async function loadMessages() {
            try {
                setMessages([]);
                const data = await getSessionMessages(sessionId as string);
                setMessages(
                    data.map((messages, index) => ({
                        id: `${sessionId}-${index}`,
                        role: messages.role,
                        content: messages.content
                    }))
                )
            } catch (error) {
                console.error("Failed to load messages: ", error)
            }
        }

        loadMessages();
    }, [sessionId])

    async function sendMessage(question: string) {
        const trimmedQuestion = question.trim();

        if (!trimmedQuestion || isLoading || !sessionId) {
            return;
        }

        const userMessage: Message = {
            id: createMessageId(),
            role: "user",
            content: trimmedQuestion,
        };
        const assistantMessageId = createMessageId();

        const assistantMessage: Message = {
            id: assistantMessageId,
            role: "assistant",
            content: "",
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
            assistantMessage
        ]);

        setIsLoading(true);
        try {
            const response = await ChatService.sendStructuredMessage(sessionId, question);

            const assistantMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: response.answer,
                structured: response,
            };

            setMessages((previous) => [
                ...previous,
                assistantMessage,
            ]);
            onMessageComplete?.();
        } catch (error) {
            console.error("something went wrong :", error)
        } finally {
            setIsLoading(false);
        }

    }

    return {
        messages,
        sendMessage,
        isLoading,
        sessionId,

    };
}