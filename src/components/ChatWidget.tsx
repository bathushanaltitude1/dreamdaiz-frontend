import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm DreamDaiz AI Assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: "Thanks for your message! Our team will get back to you soon. In the meantime, feel free to explore our features or contact us directly.",
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group"
        style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageCircle className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
        )}
        
        {/* Notification Badge */}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-[#FF0B55] rounded-full animate-pulse"></div>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-96 bg-black/95 backdrop-blur-xl rounded-2xl border border-[#FF0B55]/30 shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}>
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-full" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                <Bot className="h-5 w-5 text-[#FF0B55]" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">DreamDaiz AI</h3>
                <p className="text-[#FFDEDE] text-xs">Online now</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto h-64">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl ${
                    message.isBot
                      ? 'bg-[#FF0B55]/20 text-[#FFDEDE] border border-[#FF0B55]/30'
                      : 'text-white'
                  }`}
                  style={message.isBot ? {} : {background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-[#FF0B55]/30">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-black/50 border border-[#FF0B55]/30 rounded-xl px-4 py-2 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none text-sm"
              />
              <button
                type="submit"
                className="p-2 rounded-xl transition-all duration-300 transform hover:scale-110"
                style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
              >
                <Send className="h-4 w-4 text-white" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
