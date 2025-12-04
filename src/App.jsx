import {useEffect, useState} from 'react';
import {ChatInput} from './components/ChatInput';
import {Chatbot} from 'supersimpledev';
import ChatMessages from './components/ChatMessages';
import './App.css';

 function App() {
    const [chatMessages, setChatMessages] = useState( JSON.parse(localStorage.getItem('message')) || [] );
        useEffect(()=>{
          Chatbot.addResponses({
            "loki":"wassup loki",
            "hi":"hi ^-^",
            "Whats wrong with u":"Chill out homie!",
            "whats your name":"none of ur business"
          });
        },[]);
         useEffect(()=>{
          localStorage.setItem('message',JSON.stringify(chatMessages));
            
        },[chatMessages]);
       
        return (

          <div className="app-container">
            {chatMessages.length === 0 && (
              <p className="welcome-message">
                Welcome to the chatbot, Send ur msg!
              </p>
            )}
            {<ChatMessages
              chatMessages={chatMessages}
            />  }  
            <ChatInput
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
          </div>
        );
      }

export default App
