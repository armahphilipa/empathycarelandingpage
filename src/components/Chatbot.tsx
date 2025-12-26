import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Welcome message
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "Hello! I'm your healthcare assistant. I can help you with:\n\n• Booking appointments\n• Finding doctors\n• Hospital information\n• Emergency contacts\n\nHow can I assist you today?",
        isBot: true,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Simulate Rasa API call
      // In a real implementation, replace this with actual Rasa endpoint
      const response = await simulateRasaResponse(inputValue);
      
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: response,
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 1000);
    } catch (error) {
      setIsTyping(false);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I'm having trouble connecting right now. Please try again later or call us at (555) 123-4567 for immediate assistance.",
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const simulateRasaResponse = async (input: string): Promise<string> => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('appointment') || lowerInput.includes('book')) {
      return "I can help you book an appointment! You can:\n\n1. Use our appointment form on this page\n2. Call us at (555) 123-4567\n3. Visit our reception desk\n\nWhich department would you like to book with?";
    }
    
    if (lowerInput.includes('doctor') || lowerInput.includes('specialist')) {
      return "We have excellent specialists in:\n\n• Cardiology - Dr. Sarah Johnson\n• Pediatrics - Dr. Michael Chen\n• Orthopedics - Dr. Emily Rodriguez\n• Neurology - Dr. David Thompson\n\nWould you like to know more about any specific doctor or department?";
    }
    
    if (lowerInput.includes('emergency') || lowerInput.includes('urgent')) {
      return "🚨 For medical emergencies:\n\n• Call 911 immediately\n• Our ER is open 24/7\n• Location: 123 Healthcare Ave\n• Emergency hotline: (555) 911-HELP\n\nIs this a medical emergency? If yes, please call 911 now.";
    }
    
    if (lowerInput.includes('hours') || lowerInput.includes('time')) {
      return "Our hospital hours:\n\n🏥 General Hospital: 24/7\n⏰ Outpatient Clinics: 8:00 AM - 6:00 PM\n📞 Phone Lines: 24/7\n🚗 Parking: 24/7 (Free for patients)\n\nNeed directions or have other questions?";
    }
    
    if (lowerInput.includes('location') || lowerInput.includes('address')) {
      return "📍 Our Location:\n\nMedical Center Hospital\n123 Healthcare Avenue\nMedical District, MD 12345\n\n🚗 Free parking available\n🚌 Bus routes: 15, 32, 67\n🚇 Metro: Medical Center Station\n\nNeed directions or parking information?";
    }
    
    return "I understand you're asking about healthcare services. Here are some ways I can help:\n\n• Schedule appointments\n• Find doctors and specialists\n• Provide hospital information\n• Share emergency contacts\n• Answer general questions\n\nCould you please be more specific about what you need help with?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg transition-all duration-300 z-50 ${
          isOpen 
            ? 'bg-red-600 hover:bg-red-700' 
            : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white mx-auto" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white mx-auto" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-40 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Healthcare Assistant</h3>
                <p className="text-blue-100 text-sm">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                  }`}
                >
                  <div className="flex items-start">
                    {message.isBot && (
                      <Bot className="w-4 h-4 mr-2 mt-0.5 text-blue-600" />
                    )}
                    {!message.isBot && (
                      <User className="w-4 h-4 mr-2 mt-0.5 text-white" />
                    )}
                    <div className="whitespace-pre-line text-sm leading-relaxed">
                      {message.text}
                    </div>
                  </div>
                  <div className={`text-xs mt-1 ${message.isBot ? 'text-gray-500' : 'text-blue-100'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl">
                  <div className="flex items-center">
                    <Bot className="w-4 h-4 mr-2 text-blue-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full flex items-center justify-center hover:from-blue-700 hover:to-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;