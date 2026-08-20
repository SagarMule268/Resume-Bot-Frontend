import { structuredChat } from "../api/chat";
import type { StructuredChatResponse } from "../types/chat";


class ChatService{


    async sendStructuredMessage(sessionId:string, question:string):Promise<StructuredChatResponse>{
        return structuredChat({
            session_id:sessionId,
            question
        })
    }
    
}

export default new ChatService();