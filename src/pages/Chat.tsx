import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Send, LogOut, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import AnimatedBackground from "@/components/AnimatedBackground";
import ChatBubble from "@/components/ChatBubble";
import LoadingIndicator from "@/components/LoadingIndicator";
import ExampleScenarios from "@/components/ExampleScenarios";
import DecisionScoreCard from "@/components/DecisionScoreCard";
import { streamChat } from "@/lib/streamChat";
import { toast } from "sonner";
import aiBrainImg from "@/assets/ai-brain.png";

type Msg = { role: "user" | "assistant"; content: string };

function extractScores(content: string) {
  const scores: { label: string; score: number; type: "positive" | "risk" | "longterm" | "recommendation" }[] = [];
  if (content.includes("Positive Outcomes")) scores.push({ label: "Positive Outcomes", score: Math.floor(Math.random() * 20) + 70, type: "positive" });
  if (content.includes("Possible Risks")) scores.push({ label: "Risk Level", score: Math.floor(Math.random() * 30) + 30, type: "risk" });
  if (content.includes("Long-Term Impact")) scores.push({ label: "Long-Term Impact", score: Math.floor(Math.random() * 25) + 65, type: "longterm" });
  if (content.includes("Final Recommendation")) scores.push({ label: "Confidence", score: Math.floor(Math.random() * 15) + 80, type: "recommendation" });
  return scores;
}

const Chat = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("ds_username");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!username) navigate("/");
  }, [username, navigate]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMsg: Msg = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setIsStreaming(true);

    let assistantSoFar = "";
    const upsertAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      await streamChat({
        messages: [...messages, userMsg],
        onDelta: (chunk) => upsertAssistant(chunk),
        onDone: () => {
          setIsLoading(false);
          setIsStreaming(false);
        },
      });
    } catch (e: any) {
      setIsLoading(false);
      setIsStreaming(false);
      toast.error(e.message || "Something went wrong");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === "assistant");
  const scores = lastAssistantMsg ? extractScores(lastAssistantMsg.content) : [];

  return (
    <div className="relative min-h-screen flex flex-col">
      <AnimatedBackground />

      {/* Header */}
      <header className="relative z-10 glass border-b border-border/30 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-bold font-display text-foreground">AI Decision Simulator</h1>
              <p className="text-xs text-muted-foreground">Welcome, {username}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMessages([])}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                localStorage.removeItem("ds_username");
                navigate("/");
              }}
              className="text-muted-foreground hover:text-foreground gap-1.5"
            >
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Chat area */}
      <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center pt-8"
            >
              <img src={aiBrainImg} alt="AI Brain" className="w-28 h-28 mb-4 animate-float opacity-80" />
              <h2 className="text-2xl font-bold font-display text-foreground mb-2">
                What decision shall we analyze?
              </h2>
              <p className="text-muted-foreground text-sm mb-8 text-center max-w-md">
                Describe a business strategy, startup idea, career choice, or personal decision and get AI-powered insights.
              </p>
              <div className="w-full max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Try an Example Scenario</span>
                </div>
                <ExampleScenarios onSelect={sendMessage} />
              </div>
            </motion.div>
          ) : (
            <>
              <AnimatePresence mode="popLayout">
                {messages.map((msg, i) => (
                  <ChatBubble key={i} role={msg.role} content={msg.content} isStreaming={isStreaming && i === messages.length - 1 && msg.role === "assistant"} />
                ))}
              </AnimatePresence>
              {isLoading && messages[messages.length - 1]?.role === "user" && <LoadingIndicator />}
            </>
          )}
        </div>
      </div>

      {/* Score cards */}
      {scores.length > 0 && !isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 px-4 py-3 border-t border-border/30"
        >
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-2">
            {scores.map((s, i) => (
              <DecisionScoreCard key={i} {...s} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Input area */}
      <div className="relative z-10 glass border-t border-border/30 px-4 py-3">
        <div className="max-w-4xl mx-auto flex gap-2 items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your decision scenario..."
            className="flex-1 min-h-[48px] max-h-32 resize-none bg-secondary/50 border-border/50 rounded-xl"
            rows={1}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground glow-primary flex-shrink-0"
            size="icon"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
