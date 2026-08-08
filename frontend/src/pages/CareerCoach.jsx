import { useState } from "react";
import { sendMessage } from "../services/aiService";
import { Bot, User, Send, Loader2, Sparkles } from "lucide-react";

function CareerCoach() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const data = await sendMessage(message);

      const aiMessage = {
        sender: "ai",
        text: data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Something went wrong.",
        },
      ]);
    }

    setMessage("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-[#F8FAFC] flex flex-col">

      {/* Header */}
      <div className="bg-[#111827]/80 backdrop-blur-md border-b border-[#334155] px-6 sm:px-10 py-5 flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0">
          <Bot className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight">
            AI Career Coach
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
            Personalized guidance for your career journey.
          </p>
        </div>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 py-8">
        <div className="max-w-3xl mx-auto">

          {messages.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center text-center py-16">
              <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-semibold text-[#F8FAFC] mb-1.5">
                Ask your AI Career Coach anything
              </h2>
              <p className="text-sm text-[#94A3B8] max-w-sm">
                Get advice on interviews, resumes, career paths, and skill building.
              </p>
            </div>
          )}

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`mb-5 flex items-start gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >

              {msg.sender === "ai" && (
                <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-2xl px-4 py-3 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed shadow-lg shadow-black/10 ${
                  msg.sender === "user"
                    ? "bg-[#2563EB] text-white rounded-tr-sm"
                    : "bg-[#111827] border border-[#334155] text-[#F8FAFC] rounded-tl-sm"
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-lg bg-[#1E293B] border border-[#334155] flex items-center justify-center text-[#94A3B8] shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}

            </div>

          ))}

          {loading && (
            <div className="mb-5 flex items-start gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#111827] border border-[#334155] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-[#94A3B8] animate-spin" />
                <p className="text-sm text-[#94A3B8]">
                  DevMentor AI is typing...
                </p>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Input */}
      <div className="border-t border-[#334155] bg-[#111827]/80 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-5">
        <div className="max-w-3xl mx-auto flex gap-3">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything..."
            className="flex-1 px-4 py-3 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </>
            )}
          </button>

        </div>
      </div>

    </div>
  );
}

export default CareerCoach;