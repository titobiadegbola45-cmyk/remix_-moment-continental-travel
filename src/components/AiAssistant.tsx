import React, { useState, useRef, useEffect } from "react";
import { ChatTurn } from "../types";
import { Send, Compass, MessageSquareCode, Sparkles, AlertCircle, Bot, User, RefreshCw, HelpCircle } from "lucide-react";

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: "model",
      text: "Warm greetings! I am your AI Travel Assistant at Moment Continental Travels. Whether you have questions regarding Saudi Umrah packages, Christian Holy Land pilgrimages in Jordan or Israel, flight bookings, travel insurance, or general visa advisory, ask me anything!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatTurn = {
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);
    setErrorText(null);

    try {
      // Gather previous chat turns to preserve conversational context
      const chatHistory = messages.slice(-6).map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, chatHistory })
      });

      if (!res.ok) {
        throw new Error("Our advisors are currently reviewing incoming physical documents. Please try again in a few seconds.");
      }

      const data = await res.json();
      
      const modelMsg: ChatTurn = {
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, modelMsg]);

    } catch (err: any) {
      console.error("AI fetch error:", err);
      setErrorText("Our database connection took too long to compile resources. Please submit the Contact Form or retry your question.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  const starterPrompts = [
    "Requirements for Turkish fully-funded Scholarship?",
    "Hajj lodging & distance to Kaaba?",
    "UK Visa 28-day financial proof rule?",
    "What landmarks are on the Holy Land Tour?"
  ];

  return (
    <section id="ai-assistant-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-2">
            Instant Consultation
          </span>
          <h2 className="text-3xl font-extrabold font-sans text-gray-900 tracking-tight flex items-center justify-center space-x-2">
            <Sparkles className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>AI Travel & Pilgrimage Advisor</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-gray-500 font-sans">
            Have questions about visas, admissions, or pilgrimage rituals? Ask our Gemini-powered advisor for immediate, verified answers custom-tailored for Nigerian applicants.
          </p>
        </div>

        {/* Chat System Shell */}
        <div 
          className="border border-emerald-100 rounded-3xl overflow-hidden shadow-xl bg-slate-50 flex flex-col h-[520px]"
          id="ai-chat-console"
        >
          {/* Header Bar */}
          <div className="bg-emerald-950 px-5 py-4 flex items-center justify-between border-b border-emerald-800 text-white shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-emerald-100 relative">
                <Bot className="w-6 h-6" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-emerald-950 animate-pulse" />
              </div>
              <div>
                <span className="font-extrabold text-sm block font-sans">Corporate AI Advisor</span>
                <span className="text-[10px] text-emerald-400 font-medium font-sans">Powered by Gemini 3.5 • Response time: 1s</span>
              </div>
            </div>
            
            <button
              onClick={() => {
                setMessages([
                  {
                    role: "model",
                    text: "Warm greetings! Chat session has been refreshed. What can I help you plan or check today?",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ]);
                setErrorText(null);
              }}
              className="p-2 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 rounded-lg transition-colors focus:outline-none"
              title="Refresh Chat Thread"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Stream Pane */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4" id="chat-messages-container">
            {messages.map((msg, i) => {
              const isUser = msg.role === "user";
              return (
                <div 
                  key={i} 
                  className={`flex items-start space-x-2.5 max-w-[85%] ${
                    isUser ? "ml-auto flex-row-reverse space-x-reverse" : "mr-auto"
                  }`}
                >
                  {/* Sender Avatar */}
                  <div className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 ${
                    isUser ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  }`}>
                    {isUser ? <User className="w-4.5 h-4.5" /> : <Bot className="w-4.5 h-4.5" />}
                  </div>

                  {/* Message Bubble */}
                  <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    isUser 
                      ? "bg-emerald-600 text-white rounded-tr-none" 
                      : "bg-white text-gray-800 border border-emerald-50 rounded-tl-none font-sans"
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className={`block text-[9px] text-right mt-1.5 font-sans ${
                      isUser ? "text-emerald-200" : "text-gray-400"
                    }`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Waiting/Loading State Spinner */}
            {loading && (
              <div className="flex items-center space-x-2 mr-auto max-w-[85%]">
                <div className="w-8.5 h-8.5 rounded-lg bg-emerald-100 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4.5 h-4.5" />
                </div>
                <div className="bg-white border border-emerald-50 p-4 rounded-2xl rounded-tl-none flex items-center space-x-2 shadow-xs">
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{   animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{   animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" style={{   animationDelay: "300ms" }} />
                  </div>
                  <span className="text-xs text-gray-400 font-mono italic">Consultant is typing...</span>
                </div>
              </div>
            )}

            {/* Error Message banner */}
            {errorText && (
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start space-x-2.5 text-xs text-rose-800">
                <AlertCircle className="w-4.5 h-4.5 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorText}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick starter chips */}
          <div className="px-5 py-2 bg-white/70 border-t border-emerald-50 shrink-0">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5 flex items-center space-x-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Recommended Starters:</span>
            </span>
            <div className="flex flex-wrap gap-1.5 overflow-x-auto max-h-[80px]" id="chat-starters-list">
              {starterPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 text-[10px] py-1.5 px-3 rounded-lg transition-colors shrink-0"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Form Input bar */}
          <form 
            onSubmit={handleFormSubmit} 
            className="p-4 bg-white border-t border-emerald-100 flex items-center space-x-2.5 shrink-0"
            id="chat-input-form"
          >
            <input
              type="text"
              required
              value={inputVal}
              disabled={loading}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type your question (e.g. Can I pay tuition in installments?)..."
              className="flex-1 text-xs sm:text-sm border border-gray-250 rounded-xl px-4 py-3 bg-gray-50 focus:bg-white focus:outline-emerald-600 focus:border-emerald-600"
            />
            <button
              type="submit"
              disabled={loading || !inputVal.trim()}
              id="send-chat-btn"
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white p-3 rounded-xl transition-all shadow shrink-0"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
