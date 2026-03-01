import { Sparkles, Send, Heart, Share2, MapPin } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Suggestion {
  description: string;
  items: string[];
  occasion: string;
  ecoScore: number;
}

export default function AIGenerator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI styling assistant. 👗✨ I'd love to help you create the perfect outfit! Tell me about the occasion or your mood, and I'll suggest some amazing combinations from our collection.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [likedOutfits, setLikedOutfits] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // Call the AI API
      const response = await fetch("/api/outfit-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          conversationHistory: messages,
        }),
      });

      const data = await response.json();

      // Add assistant response
      const assistantMessage: Message = {
        role: "assistant",
        content: data.message,
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Update suggestions if provided
      if (data.suggestions) {
        setSuggestions(data.suggestions);
      }
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: Message = {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const toggleLikeOutfit = (index: number) => {
    setLikedOutfits((prev) => {
      const newLiked = new Set(prev);
      const key = `outfit-${index}`;
      if (newLiked.has(key)) {
        newLiked.delete(key);
      } else {
        newLiked.add(key);
      }
      return newLiked;
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">AI Outfit Generator</h1>
              <p className="text-xs text-muted-foreground">Your personal stylist</p>
            </div>
          </div>
          <Link
            to="/home"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ✕
          </Link>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-card border border-border text-foreground rounded-bl-none"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}

          {/* Outfit Suggestions */}
          {suggestions.length > 0 && (
            <div className="mt-6 space-y-4">
              <p className="text-sm font-semibold text-foreground text-center">
                Suggested Outfits
              </p>
              {suggestions.map((outfit, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Outfit Header */}
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 border-b border-border">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {outfit.description}
                        </h4>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {outfit.occasion}
                        </p>
                      </div>
                      <div className="bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-1 rounded-lg text-xs font-semibold">
                        🌱 {outfit.ecoScore}% Eco
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="p-4">
                    <div className="space-y-2 mb-4">
                      {outfit.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <button
                        onClick={() => toggleLikeOutfit(idx)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-colors ${
                          likedOutfits.has(`outfit-${idx}`)
                            ? "bg-red-500/20 text-red-500"
                            : "bg-muted text-foreground hover:bg-muted/80"
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            likedOutfits.has(`outfit-${idx}`)
                              ? "fill-current"
                              : ""
                          }`}
                        />
                        Save
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground hover:bg-muted/80 py-2 rounded-lg font-medium transition-colors">
                        <Share2 className="w-4 h-4" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-card border border-border text-foreground px-4 py-3 rounded-2xl rounded-bl-none">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                  <div
                    className="w-2 h-2 rounded-full bg-primary animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 rounded-full bg-primary animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your style or the occasion..."
              className="flex-1 bg-card border border-border text-foreground placeholder-muted-foreground px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-primary text-primary-foreground p-3 rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
