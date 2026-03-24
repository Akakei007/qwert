import { useChats } from './chatStore';
import { create } from 'zustand'
import { useRef, useState } from 'react';
import { useMessage } from './Message';

export function ChatItem({name , avatar})
{
    return(
        <div className="chat-nav">
                <img src="src/icons\ava.jpg" alt="" className="avatarka"/>
                <p className="name-nav">имя1</p>
            </div>
    );
};

export function UserInfo({online , avatar , name})
{
    return(
        <div className="user-info">
              <img src="src/icons/ava.jpg" alt=""/>
              <div className="user-text">
              <p className="name-header">имя1</p>
              <p className="activity">В сети</p>
              </div>
        </div>
    )
};
export function Message(props){
    return (
        <div className="message">
            {props.text}
        </div>
    )
}

export function UserMessage({ usserMessage , avatar, name, departureTime }){
    return(
        <div className="user-message">Привет я usserMessage</div>
    )
}

export function Search({search}){
    return(
        <div className="search">
                    <img src="src/icons\lupa.jpg" alt=""/>
                    <p>Поиск</p>
                </div>
    )
}
export function UserInputField({inputMessage}){
    const {addMessage} = useMessage()
    const [messageBuffer, setMessageBuffer] = useState("");
    const inputRef = useRef(null)

    const validateMessage = () => {
        if (!messageBuffer) {
            alert('ты тупой еблан, напиши текст блять, голубей зря не гоняй')
            return false
        }
        else {
            return true
        }
    }

    const handleCreate = (e) => {
        if (validateMessage) {
            addMessage({text: e.target.value})
            console.log('new message text', e, e.target.value)
            setMessageBuffer("")
            inputRef.current.value = ""
        }
    }

    const handleSend = (e) => {
        if (e.key === "Enter" && validateMessage()) {
            addMessage({text: messageBuffer})
            setMessageBuffer("")
            inputRef.current.value = ""
        }
    }

    return(
        <div style={{display: "flex", justifyContent: "space-between"}}>
            <img src="src/icons/plane.jpg" alt=""className="strochka1"/>
            <input ref={inputRef} onKeyDown={handleSend} onChange={(e) => setMessageBuffer(e.target.value)} className="user-input-field"/>
            <img src="src/icons/skrepka.jpg" onClick={handleCreate} alt="" className="strochka2"/>
        </div>
    )
}


