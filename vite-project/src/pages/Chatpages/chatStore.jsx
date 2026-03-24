import {create} from "zustand";


export const useChats = create((set) =>({
    chats: [{
        id:'123',
        user_ids: '123' },
        {
            id:'123131',
            user_ids:'234142141'
        },
        {
            id:'12314331',
            user_ids:'23443142141'
        },
        {
            id:'1232123131',
            user_ids:'23444142141'
        }
    
    ],
    addChats: (text,user_ids ) =>
        set((state)  =>({
            chats: [...state.chats, {id: uuidv4(), text, user_ids}]
        }))
 }))
