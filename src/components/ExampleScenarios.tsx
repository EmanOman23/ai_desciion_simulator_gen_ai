import { motion } from "framer-motion";
import { Briefcase, Rocket, GraduationCap, Heart } from "lucide-react";

const scenarios = [
  {
    icon: Briefcase,
    label: "Business Strategy",
    prompt: "Should I expand my e-commerce business into international markets or focus on deepening my domestic presence first?",
  },
  {
    icon: Rocket,
    label: "Startup Idea",
    prompt: "I'm thinking of launching an AI-powered personal finance app. Is this a viable startup idea in 2026?",
  },
  {
    icon: GraduationCap,
    label: "Career Choice",
    prompt: "Should I leave my stable corporate job to pursue a Master's degree in AI and Machine Learning?",
  },
  {
    icon: Heart,
    label: "Life Decision",
    prompt: "Should I relocate to a new city for better career opportunities, leaving behind my established social network?",
  },
];

interface Props {
  onSelect: (prompt: string) => void;
}

const ExampleScenarios = ({ onSelect }: Props) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {scenarios.map((s, i) => (
      <motion.button
        key={i}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect(s.prompt)}
        className="glass rounded-xl p-4 text-left hover:border-primary/40 transition-colors group cursor-pointer"
      >
        <div className="flex items-center gap-2 mb-2">
          <s.icon className="w-4 h-4 text-primary group-hover:text-primary" />
          <span className="text-sm font-semibold font-display text-foreground">{s.label}</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{s.prompt}</p>
      </motion.button>
    ))}
  </div>
);

export default ExampleScenarios;
