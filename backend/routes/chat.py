from fastapi import APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
import logging
import os
from datetime import datetime

from emergentintegrations.llm.chat import LlmChat, UserMessage
from models.chat import ChatRequest, ChatResponse, ChatMessage

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/chat", tags=["chat"])


def get_chat_router(db: AsyncIOMotorDatabase):
    @router.post("", response_model=ChatResponse)
    async def chat(request: ChatRequest):
        """
        Send a message to the AI chatbot and get a response
        """
        try:
            # Store user message
            user_msg = ChatMessage(
                session_id=request.session_id,
                role="user",
                message=request.message
            )
            user_dict = user_msg.dict()
            user_dict["_id"] = user_dict.pop("id")
            await db.chat_history.insert_one(user_dict)

            # Get chat history for context (last 10 messages)
            history = await db.chat_history.find(
                {"session_id": request.session_id}
            ).sort("timestamp", -1).limit(10).to_list(10)
            history.reverse()  # Oldest first

            # Initialize LLM chat
            api_key = os.environ.get('EMERGENT_LLM_KEY')
            if not api_key:
                raise HTTPException(status_code=500, detail="EMERGENT_LLM_KEY not configured")

            system_message = (
                "You are ZEUS Bot, a helpful AI assistant for ZEUS STORE, a premium men's streetwear brand. "
                "Help customers with product questions, sizing (S to XXL, oversized runs large), "
                "shipping (free over ₹1999, 3-5 days), and recommendations. "
                "Keep responses concise, energetic, and street-smart. "
                "If asked about products, mention our categories: Oversized, Regular, and Slim fits. "
                "Popular items: NEON THUNDER HOODIE (₹1,499), TECH JOGGERS PRO (₹1,099), POWER STORM JACKET (₹2,399)."
            )

            chat_client = LlmChat(
                api_key=api_key,
                session_id=request.session_id,
                system_message=system_message
            ).with_model("openai", "gpt-4o-mini")

            # Send message
            user_message = UserMessage(text=request.message)
            response_text = await chat_client.send_message(user_message)

            # Store assistant response
            assistant_msg = ChatMessage(
                session_id=request.session_id,
                role="assistant",
                message=response_text
            )
            assistant_dict = assistant_msg.dict()
            assistant_dict["_id"] = assistant_dict.pop("id")
            await db.chat_history.insert_one(assistant_dict)

            return ChatResponse(
                response=response_text,
                session_id=request.session_id
            )

        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error in chat: {e}")
            raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

    @router.get("/history/{session_id}")
    async def get_chat_history(session_id: str, limit: int = 50):
        """
        Get chat history for a session
        """
        try:
            history = await db.chat_history.find(
                {"session_id": session_id}
            ).sort("timestamp", 1).limit(limit).to_list(limit)

            for msg in history:
                msg["id"] = msg.pop("_id")

            return {"messages": history}

        except Exception as e:
            logger.error(f"Error fetching chat history: {e}")
            raise HTTPException(status_code=500, detail=str(e))

    return router
