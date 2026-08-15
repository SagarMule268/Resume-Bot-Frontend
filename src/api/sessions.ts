import apiClient from "./client";
import type { ChatSession } from "../types/session";

export interface ChatMessage {
    role: "user" | "assistant";
    content:string;
}

export async function createSession():Promise<ChatSession> {
    const response = await apiClient.post<ChatSession>("/chat/sessions");

    return response.data;
}


export async function getSessions():Promise<ChatSession[]> {
    const response = await apiClient.get<ChatSession[]>("/chat/sessions");

    return response.data
}


export async function getSessionMessages(sessionId:string):Promise<ChatMessage[]> {
    const response = await apiClient.get<ChatMessage[]>(`/chat/sessions/${sessionId}/messages`);
    return response.data
}

export async function deleteSession(session_id:string):Promise<void> {

    await apiClient.delete(`/chat/sessions/${session_id}`);
    
}

export async function getSession(sessionId:string):Promise<ChatSession> {
    const response = await apiClient.get<ChatSession>(`/chat/sessions/${sessionId}`);

    return response.data;
}