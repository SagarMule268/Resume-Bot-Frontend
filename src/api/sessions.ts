import apiClient from "./client";
import type { ChatSession } from "../types/session";

export async function createSession():Promise<ChatSession> {
    const response = await apiClient.post<ChatSession>("/chat/sessions");

    return response.data;
}


export async function getSessions():Promise<ChatSession[]> {
    const response = await apiClient.get<ChatSession[]>("/chat/sessions");

    return response.data
}


export async function deleteSession(session_id:string):Promise<void> {

    await apiClient.delete(`/chat/sessions/${session_id}`);
    
}