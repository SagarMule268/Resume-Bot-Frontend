import { useEffect, useState } from "react";

import { streamChatMessage } from "../api/chat";
import type { Message } from "../types/chat";
import { getSessionMessages } from "../api/sessions";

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
                const data = await getSessionMessages(sessionId);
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
            await streamChatMessage({
                session_id: sessionId,
                question: trimmedQuestion
            },
                (chunk) => {
                    setMessages((prev) =>
                        prev.map((message) =>
                            message.id === assistantMessageId ? {
                                ...message,
                                content: message.content + chunk,
                            }
                                : message
                        )
                    )
                }
            );
            onMessageComplete?.();

        } catch (error) {
            console.error("Streaming request failed ", error);


            setMessages((prev) =>
                prev.map((message) =>
                    message.id === assistantMessageId ?
                        {
                            ...message,
                            content: "Sorry, I couldn't process your request."
                        } : message
                )
            );

        } finally {
            setIsLoading(false)
        }

    }

    return {
        messages,
        sendMessage,
        isLoading,
        sessionId,

    };
}