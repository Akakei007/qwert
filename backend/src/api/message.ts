import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();


router.post("/send", async (req, res) => { 
  try {
    const { text, senderId, receiverId } = req.body;
    if (!text || !senderId || !receiverId) {
      return res.status(400).json({ error: "missing fields" });
    }
    const message = await prisma.message.create({  
      data: {  
        text,
        senderId,
        receiverId,
      },
    });
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to send message" });
  }
}); 


router.get("/receive", async (req, res) => {  
  try {
    const { senderId, receiverId } = req.query; 
    const messages = await prisma.message.findMany({  
      where: {
        OR: [
          {
            senderId: Number(senderId),
            receiverId: Number(receiverId),
          },
          {
            senderId: Number(receiverId),
            receiverId: Number(senderId),
          },
        ],
      },
      orderBy: {
        createdAt: "asc",
      },
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to receive messages" });  
  }
});  


router.delete("/:id", async (req, res) => {  
  try {
    const messageId = Number(req.params.id);
    await prisma.message.delete({
      where: { id: messageId },
    });
    res.json({ success: true });  
  } catch (error) {  
    res.status(500).json({ error: "Failed to delete message" });
  }
});  

export default router;