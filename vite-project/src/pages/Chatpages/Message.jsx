import { create } from 'zustand'
import { v4 as uuidv4 } from "uuid"

export const useMessage = create((set) => ({
  messages: [],

  addMessage: (text, chatId) =>
    set((state) => ({
      messages: [...state.messages,
        {
          id: uuidv4(),text,chatId,
        },//зустант сообщения
      ],
    })),
}));
