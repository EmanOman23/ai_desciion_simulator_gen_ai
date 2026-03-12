import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Brain, User } from "lucide-react";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
}

const ChatBubble = ({ role, content, isStreaming }: ChatBubbleProps) => {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${
          isUser
            ? "bg-accent/20 border border-accent/30"
            : "bg-primary/20 border border-primary/30"
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-accent" />
        ) : (
          <Brain className="w-4 h-4 text-primary" />
        )}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-accent/15 border border-accent/20 rounded-tr-sm"
            : "glass rounded-tl-sm"
        }`}
      >
        <div className="prose-chat text-sm text-foreground/90">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
        {isStreaming && (
          <motion.span
            className="inline-block w-2 h-4 bg-primary ml-1 rounded-sm"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default ChatBubble;
