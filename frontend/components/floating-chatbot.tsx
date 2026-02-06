"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Send, User, Bot, X, Sparkles } from "lucide-react";


export const FloatingChatbot = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI learning companion. How can I help you master your subjects today?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isQuizActive, setIsQuizActive] = useState(false);

  // Check for quiz-active class on mount and on custom event
  useEffect(() => {
    const checkQuizState = () => {
      setIsQuizActive(document.body.classList.contains("quiz-active"));
    };

    checkQuizState(); // Initial check
    window.addEventListener("quiz-state-change", checkQuizState);
    return () => window.removeEventListener("quiz-state-change", checkQuizState);
  }, []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Hide ONLY on quiz pages, or if a quiz is active via Notion/State
  if (pathname?.includes("/quiz") || isQuizActive) {
    return null;
  }



  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();

    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.details || errorData.error || "Failed to get response");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response || "I'm here to help! Could you rephrase your question?",
        },
      ]);
    } catch (error: any) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: ${error.message || "I'm having trouble connecting to the AI brain right now. Please try again later."}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }

  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* ChatGPT Styled Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 pointer-events-none">
          <div
            className="w-full max-w-[70%] h-[80vh] flex flex-col rounded-2xl border border-[#424242] bg-[#212121] shadow-2xl animate-in zoom-in-95 duration-200 pointer-events-auto overflow-hidden text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#333333] bg-[#2f2f2f]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#10a37f] flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <h3 className="font-semibold text-lg tracking-tight">AI Study Guide</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-[#3d3d3d] transition-colors text-neutral-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Content */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto bg-[#212121]"
            >
              <div className="max-w-3xl mx-auto py-10 px-6 space-y-10">
                {messages.map((message, index) => (
                  <div key={index} className="flex gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className={`w-9 h-9 flex-shrink-0 rounded-md flex items-center justify-center ${message.role === 'assistant' ? 'bg-[#10a37f]' : 'bg-[#5436da]'
                      }`}>
                      {message.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
                    </div>
                    <div className="flex-1 space-y-2 pt-1">
                      <p className="font-bold text-xs uppercase tracking-widest text-neutral-500">
                        {message.role === 'assistant' ? 'Assistant' : 'You'}
                      </p>
                      <div className="text-[15px] leading-relaxed text-neutral-200 whitespace-pre-wrap">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-6 animate-pulse">
                    <div className="w-9 h-9 bg-[#10a37f] rounded-md flex items-center justify-center">
                      <Sparkles size={16} />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="h-4 w-24 bg-[#333] rounded mb-2"></div>
                      <div className="h-20 w-full bg-[#333] rounded"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Input Bar - ChatGPT Style */}
            <div className="p-6 pt-0 bg-[#212121]">
              <div className="max-w-3xl mx-auto relative group">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Message AI Study Guide..."
                  className="w-full bg-[#2f2f2f] border border-[#424242] rounded-2xl px-6 py-4 pr-14 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#10a37f]/50 transition-all resize-none min-h-[60px] max-h-[200px]"
                  rows={1}
                  disabled={isLoading}
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !inputValue.trim()}
                  className="absolute right-3 bottom-3 p-2 bg-[#10a37f] text-white rounded-xl disabled:bg-[#333] disabled:text-neutral-600 transition-all hover:scale-105 active:scale-95"
                >
                  <Send size={18} />
                </button>
                <p className="text-[10px] text-center text-neutral-500 mt-2">
                  AI Study Guide can make mistakes. Check important info.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[#10a37f] rounded-full flex items-center justify-center shadow-2xl z-50 transition-all hover:scale-110 active:scale-95 group"
        >
          <Sparkles size={24} className="text-white group-hover:rotate-12 transition-transform" />
          <div className="absolute -top-10 right-0 bg-white text-black text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Ask Study Guide ✨
          </div>
        </button>
      )}
    </>
  );
};

