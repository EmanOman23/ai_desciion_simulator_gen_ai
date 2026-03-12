import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AnimatedBackground from "@/components/AnimatedBackground";
import aiBrainImg from "@/assets/ai-brain.png";
import decisionIcon from "@/assets/decision-icon.png";
import strategyImg from "@/assets/strategy-pattern.png";
import { toast } from "sonner";

const features = [
  { icon: Zap, title: "Instant Analysis", desc: "Get strategic insights in seconds" },
  { icon: Shield, title: "Risk Assessment", desc: "Identify pitfalls before they happen" },
  { icon: BarChart3, title: "Score Visualization", desc: "See decision impact at a glance" },
];

const Login = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error("Please enter a username");
      return;
    }
    localStorage.setItem("ds_username", username.trim());
    navigate("/chat");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <AnimatedBackground />

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <div className="flex items-center gap-3 justify-center lg:justify-start mb-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center glow-primary">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground">
              AI Decision <span className="text-gradient">Simulator</span>
            </h1>
          </div>

          <motion.img
            src={aiBrainImg}
            alt="AI Brain visualization"
            className="w-48 h-48 mx-auto lg:mx-0 mb-6 animate-float"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          />

          <p className="text-muted-foreground mb-8 text-lg max-w-md mx-auto lg:mx-0">
            Harness AI to analyze decisions, uncover risks, and discover optimal strategies for business, career, and life.
          </p>

          <div className="flex items-center gap-4 justify-center lg:justify-start mb-6">
            <img src={decisionIcon} alt="Decision analysis" className="w-10 h-10 opacity-70" />
            <img src={strategyImg} alt="Strategy patterns" className="w-10 h-10 opacity-70" />
          </div>

          <div className="space-y-3">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right - Login */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass rounded-3xl p-8 max-w-md mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold font-display text-foreground mb-2">Welcome , Please Enter a username</h2>
              <p className="text-sm text-muted-foreground">Enter your username to begin analyzing decisions</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Username</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="h-12 bg-secondary/50 border-border/50 rounded-xl focus:ring-primary"
                  maxLength={50}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-xl font-semibold text-primary-foreground bg-primary hover:bg-primary/90 glow-primary gap-2"
              >
                Start Analyzing <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground mt-6">
              Powered by advanced AI models for strategic decision analysis
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
