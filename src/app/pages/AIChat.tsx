import { useState } from "react";
import { motion } from "motion/react";
import { MessageSquare, Send, Sparkles, Bot, User, Brain } from "lucide-react";
import { GlassCard } from "../components/GlassCard";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI career assistant. I can help you with career guidance, loan recommendations, and finding opportunities. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");

  const suggestions = [
  "Find best universities for me",
  "Suggest postgraduate programs",
  "Predict my admission chances",
  "How to improve my profile?",
];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput("");

    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: generateResponse(input),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const generateResponse = (query: string): string => {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes("loan")) {
    return "I can help you find the best education loan! Based on your profile, I recommend checking SBI Education Loan with 8.5% interest rate and up to ₹1.5 Cr. Would you like me to guide you through the application process?";
  
  } else if (lowerQuery.includes("career") || lowerQuery.includes("future")) {
    return "Let me analyze your career potential! Based on current trends, AI/ML and Full Stack Development are excellent choices. Visit the Future Predictor page to get personalized predictions based on your skills and goals.";
  
  } else if (
    lowerQuery.includes("university") ||
    lowerQuery.includes("college") ||
    lowerQuery.includes("postgraduate") ||
    lowerQuery.includes("ms") ||
    lowerQuery.includes("mtech")
  ) {
    return "Great choice! Based on your profile, here are some top postgraduate options: 🎓 MS in Computer Science (USA), MSc Data Science (Canada), and M.Tech AI (India). Top universities include Stanford, University of Toronto, and IIT Bombay. Visit the Opportunities section to explore personalized recommendations.";
  
  } else if (lowerQuery.includes("skill") || lowerQuery.includes("profile")) {
    return "To strengthen your profile for top universities, focus on: 1) Strong CGPA (8.5+), 2) Projects in AI/ML or Web Dev, 3) Research or internships, 4) Good GRE/TOEFL scores. You're currently on a strong path—just improve consistency and build impactful projects!";
  
  } else {
    return "I'm here to help! You can ask me about universities, postgraduate programs, education loans, or career predictions. But I am under development yet !! Until then, explore the other features and we'll talk soon to guide you to the right path !";
  }
};

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 mb-6">
            <MessageSquare className="w-4 h-4 text-orange-400" />
            <span className="text-sm">AI-Powered Assistant</span>
          </div>
          <h1 className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-4">
            AI Chatbot
          </h1>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            Your 24/7 personal assistant for career and education guidance
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="h-[600px] flex flex-col">
            <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-3 ${
                    message.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      message.sender === "bot"
                        ? "bg-gradient-to-br from-purple-500 to-pink-500"
                        : "bg-gradient-to-br from-blue-500 to-cyan-500"
                    }`}
                  >
                    {message.sender === "bot" ? (
                      <Bot className="w-5 h-5 text-white" />
                    ) : (
                      <User className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                      message.sender === "bot"
                        ? "bg-card/80 border border-border"
                        : "bg-gradient-to-r from-purple-600 to-cyan-600"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p className="text-xs opacity-50 mt-2">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <p className="text-sm text-foreground/60 mb-3">Quick Suggestions:</p>
                <div className="grid grid-cols-2 gap-3">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-4 py-3 rounded-xl bg-accent/10 border border-accent/20 text-sm text-left hover:bg-accent/20 hover:border-accent/30 transition-all group"
                    >
                      <Sparkles className="w-4 h-4 text-accent mb-1 group-hover:scale-110 transition-transform" />
                      {suggestion}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-3 rounded-xl bg-input-background border border-border focus:border-accent focus:outline-none transition-colors"
              />
              <button
                onClick={handleSend}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          {[
            { icon: Brain, title: "Smart AI", desc: "Powered by advanced language models" },
            { icon: Sparkles, title: "Personalized", desc: "Tailored to your unique profile" },
            { icon: MessageSquare, title: "24/7 Available", desc: "Get help anytime, anywhere" },
          ].map((feature, index) => (
            <GlassCard key={index} className="text-center">
              <feature.icon className="w-10 h-10 text-accent mx-auto mb-4" />
              <h4 className="mb-2">{feature.title}</h4>
              <p className="text-sm text-foreground/60">{feature.desc}</p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
