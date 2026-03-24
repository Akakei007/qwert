import { useState } from 'react'

import {Vhod} from "./pages/vhod"
import { ChatPage } from './pages/chat'
import { RegistrationPage } from './pages/registration'
import { Route, BrowserRouter, Routes } from "react-router"
import { useMessage } from './pages/Chatpages/Message'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/vhod' element={<Vhod/>}/>
        <Route path="/reg" element={<RegistrationPage/>}/>
        <Route path="/chat" element={<ChatPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}
const Message =() => {
  const {messeges} = useMessage()
  return(
    <div>
      {messeges.map(el => <Message />)}
    </div>
  );
}

export default App
