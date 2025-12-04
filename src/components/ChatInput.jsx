import { useState} from 'react';
import {Chatbot} from 'supersimpledev';
import './ChatInput.css'
export function ChatInput({ chatMessages, setChatMessages }) {
        const [inputText, setInputText] = useState('');

        function saveInputText(event) {
          setInputText(event.target.value);
        }
        function update(){
          setChatMessages([]);
        }
        function sendMessage() {
          setChatMessages([
            ...chatMessages,
            {
              message: inputText,
              sender: 'user',
              id: crypto.randomUUID()
            },
            {
              message: Chatbot.getResponse(inputText),
              sender: 'robot',
              id: crypto.randomUUID()
            }
          ]);
         setInputText('');
        }
        function sendMessage2(event){
          if(event.key==='Enter')
            sendMessage();
        }

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message to Chatbot"
              size="30"
              onChange={saveInputText}
              onKeyDown={sendMessage2}
              value={inputText}
              className="chat-input"
            />
            <button
              onClick={sendMessage}
              className="send-button"
            >Send</button>
            <button
            onClick={update}
            className="clear-button"
            >Clear</button>
          </div>
        );
      }