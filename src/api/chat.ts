import { API_BASE_URL } from "../config/api";
import apiClient from "./client";
import type { StructuredChatResponse } from "../types/chat";


export interface ChatRequest{
    session_id:string;
    question:string;
}

export interface ChatResponse {
    answer: string;
}

export async function sendChatMessage(data: ChatRequest): Promise<ChatResponse> {
    const response = await apiClient.post<ChatResponse>(
        "/chat/",data
    );
    return response.data;
    
}

export interface StreamChatRequest{
    session_id:string;
    question:string;
}

export async function streamChatMessage(data:StreamChatRequest, onChunk:(chunk: string) =>void) {
    const response = await fetch(
        `${API_BASE_URL}/chat/stream`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(data)
        }
    );

    if(!response.ok){
        throw new Error(
            `chat request failed: ${response.status}`
        )
    }
    if(!response.body){
        throw new Error(
            `Streaming is not supported`
        )
    }

    const reader = response.body.getReader();

    const decoder = new TextDecoder();
    while(true){
        const {done,  value} = await reader.read();

        if(done){
            break;
        }
        const chunk = decoder.decode(value,{stream:true});

        onChunk(chunk);
    }

}



export interface StructuredChatRequest {
    session_id:string,
    question:string
}

export async function structuredChat (data:StructuredChatRequest):Promise<StructuredChatResponse> {
    const response = await apiClient.post<StructuredChatResponse>("/chat/structured",data)

    return response.data
    
}

