import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm the PawPals AI. Ask me anything about pet care, breeds, or adoption!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = sendMessageToGemini(userMessage.text);
      let fullResponse = '';
      
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newArr = [...prev];
          newArr[newArr.length - 1] = { role: 'model', text: fullResponse };
          return newArr;
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again later.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`${
          isOpen ? 'hidden' : 'flex'
        } fixed bottom-6 right-6 z-40 items-center justify-center w-16 h-16 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-full shadow-2xl hover:shadow-brand-500/50 hover:scale-105 transition-all duration-300 focus:outline-none ring-4 ring-white`}
        aria-label="Open AI Support"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute top-0 right-0 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></span>
      </button>

      <div
        className={`fixed bottom-0 sm:bottom-6 right-0 sm:right-6 z-50 w-full sm:w-[400px] bg-white sm:rounded-3xl shadow-2xl flex flex-col transition-all duration-300 transform origin-bottom-right border border-stone-100 overflow-hidden ${
          isOpen ? 'scale-100 opacity-100 h-[600px] max-h-[90vh]' : 'scale-0 opacity-0 h-0 w-0'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 p-6 flex justify-between items-start text-white">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Bot className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">PawPals Assistant</h3>
              <p className="text-xs text-brand-100 flex items-center mt-1">
                <Sparkles className="h-3 w-3 mr-1" /> Powered by Gemini
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)} 
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-brand-600 text-white rounded-br-sm'
                    : 'bg-white text-stone-700 border border-stone-100 rounded-bl-sm'
                } ${msg.isError ? 'bg-red-50 border-red-200 text-red-600' : ''}`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="flex justify-start">
               <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm border border-stone-100 shadow-sm flex items-center space-x-2">
                 <Loader2 className="h-4 w-4 animate-spin text-brand-500" />
                 <span className="text-xs text-stone-400 font-medium">Thinking...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-stone-100">
          <div className="flex items-center bg-stone-100 rounded-full px-2 py-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about training, food..."
              className="flex-1 bg-transparent border-none px-4 text-sm focus:ring-0 placeholder-stone-400 text-stone-800"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="p-2 bg-brand-600 text-white rounded-full hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md transform hover:scale-105 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <div className="text-center mt-2">
            <p className="text-[10px] text-stone-400">AI can make mistakes. Consult a vet for medical emergencies.</p>
          </div>
        </div>
      </div>
    </>
  );
};