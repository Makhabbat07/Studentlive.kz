import React, { useState } from "react";
import "./ChatBot.css";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const topics = {
    "жатақхана": "🏠 Бізде жатақхана туралы толық ақпарат алу үшін байланыс нөміріне хабарласыңыз: +7 700 000 00 00.",
    "жұмыс": "💼 Жұмыс орындары туралы ақпарат алу үшін HR бөліміне жазыңыз: hr@example.com",
    "стипендия": "🎓 Бізде бірнеше грант және стипендия түрлері бар. Толығырақ үшін қабылдау бөліміне хабарласыңыз.",
    "грант": "🎓 Гранттар тізімі сайттың 'Стипендия / Грант' бөлімінде көрсетілген.",
    "жеңілдік": "🔥 Қазіргі жеңілдіктер тізімін 'Жеңілдіктер' бөлімінен таба аласыз.",
    "тегін курс": "📚 Біз тегін онлайн және офлайн курстар ұсынамыз. Толығырақ 'Тегін курстар' бөлімінде.",
    "байланыс": "☎️ Байланыс нөміріміз: +7 700 000 00 00"
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    setMessages([...messages, userMessage]);

    const lowerInput = input.toLowerCase();
    let found = false;

    for (const keyword in topics) {
      if (lowerInput.includes(keyword)) {
        setMessages(prev => [...prev, userMessage, { text: topics[keyword], sender: "bot" }]);
        found = true;
        break;
      }
    }

    if (!found) {
      setMessages(prev => [...prev, userMessage, { text: "Бұл сұрақ біздің сайтқа қатысы жоқ.", sender: "bot" }]);
    }

    setInput("");
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbox">
          <div className="chat-header">💬 Сұрақтарыңызды қойыңыз</div>
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.sender}`}>{msg.text}</div>
            ))}
          </div>
          <div className="chat-input">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              placeholder="Сұрағыңызды жазыңыз..." 
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>
    </div>
  );
}