 import {v4 as uuidv4} from "uuid"
 import { create } from 'zustand'

 
 export const useUsers = create((set) =>({
    user: [{
        user_name: '2131',
        telefon_number: '123131'
    },
{
        user_name: '21431',
        telefon_number: '123134441'
    },{
        user_name: '21214131',
        telefon_number: '12344442342131'
    }],
    addUser: (user_name, telefon_number) =>
        set((state)  =>({
            user: [...state.user, {id: uuidv4(), user_name, telefon_number}]
        }))
 }))//юзеры
