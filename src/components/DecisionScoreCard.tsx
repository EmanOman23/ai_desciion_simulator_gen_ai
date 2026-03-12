import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";

interface DecisionScoreCardProps {
  label: string;
  score: number;
  type: "positive" | "risk" | "longterm" | "recommendation";
}

const config = {
  positive: { icon: TrendingUp, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  risk: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  longterm: { icon: Clock, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  recommendation: { icon: CheckCircle2, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
};

const DecisionScoreCard = ({ label, score, type }: DecisionScoreCardProps) => {
  const { icon: Icon, color, bg, border } = config[type];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${bg} ${border} border rounded-xl p-3 flex items-center gap-3`}
    >
      <Icon className={`w-5 h-5 ${color} flex-shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground truncate">{label}</p>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${type === "positive" ? "bg-success" : type === "risk" ? "bg-warning" : type === "longterm" ? "bg-primary" : "bg-accent"}`}
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <span className={`text-xs font-semibold ${color}`}>{score}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DecisionScoreCard;
