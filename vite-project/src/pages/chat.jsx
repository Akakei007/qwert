import { useState } from 'react'
import './chat.css'
import {ChatItem, UserInputField, UserMessage , UserInfo , Message , Search} from "./Chatpages/qwer.jsx"
import {useMessage} from "./Chatpages/Message.jsx"

export function ChatPage () {
    const {messages} = useMessage();
    return (
    <>
        <div className="contanier">
            <div className="nav">
                <div className="search-contanier">
                    <div className="setting">
                        <img src="src/icons/setting.png" alt=""/>
                    </div>
                    <Search/>
                    </div>
                <ChatItem/>
                <ChatItem/>
                <ChatItem/>
                <ChatItem/>
                <ChatItem/>
            </div>
        
            <div className="chat-contanier">
            <div className="chat-header">
              <UserInfo/>
            </div>
            <div className="content">
                {
                //     messages.map(el => <Message key={el.id} {...el}/>)
                messages.map((msg, index) => (
                    <Message key={msg.id || index} text={typeof msg.text === 'object' ? msg.text.text : msg.text} />
                  ))
                }
            </div>
                <div className="chat-bottom">
                    <div className="stroka">
                        <UserInputField/>
                    </div>
                </div>
            </div>
        </div>

    </>
  )
}

