import Sidebar from "./components/Sidebar"
import { useState } from "react"
import  ChatHeader from "./components/ChatHeader"
import MessageInput from "./components/MessageInput"
import Messagebubble from "./components/MessageBubble"

const intialMessages =[
  {id: 1 ,text: 'hello there', sender: 'other'},
  {id: 2 ,text: 'hi, how are you?', sender: 'me'},
  {id: 3 ,text: 'I am doing well', sender: 'other'}
]
function App(){
  const[messages, setMessages] = useState(intialMessages)

  return(
    <div className="h-screen bg-gray-100 p-4 ">
      <div className="mx=auto flex h-full max-w-6xl overflow-hidden rounded-x1 bg-white shadow-lg">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <ChatHeader/>
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-100 p-4">
            {messages.map((message)=> (
              <Messagebubble 
              key={message.id} 
              text={message.text} 
              sender={message.sender}>
            </Messagebubble>))}
          </div>
            <MessageInput setMessages = {setMessages}/>
        </div>
      </div>
    </div>
  )
}

export default App