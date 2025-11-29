import { motion } from "framer-motion";
import { Lock, Star, Check, Trophy } from "lucide-react";
import { Link } from "wouter";

const nodes = [
  { id: 1, x: 50, y: 10, status: "completed", icon: Star, title: "Basics" },
  { id: 2, x: 30, y: 25, status: "completed", icon: Check, title: "Variables" },
  { id: 3, x: 70, y: 25, status: "completed", icon: Check, title: "Types" },
  { id: 4, x: 50, y: 40, status: "active", icon: Star, title: "Functions" },
  { id: 5, x: 20, y: 55, status: "locked", icon: Lock, title: "Loops" },
  { id: 6, x: 50, y: 60, status: "locked", icon: Lock, title: "Logic" },
  { id: 7, x: 80, y: 55, status: "locked", icon: Lock, title: "Arrays" },
  { id: 8, x: 50, y: 80, status: "locked", icon: Trophy, title: "Mastery" },
];

export default function SkillTree() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold font-heading mb-2">Python Skill Tree</h1>
        <p className="text-muted-foreground">Master the fundamentals to unlock advanced modules</p>
      </div>

      <div className="flex-1 relative min-h-[600px] bg-card/30 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden shadow-inner">
        
        {/* Connecting Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          {/* Simple connections for visualization */}
          <path d="M50% 10% L30% 25%" stroke="url(#lineGradient)" strokeWidth="4" strokeDasharray="8 4" />
          <path d="M50% 10% L70% 25%" stroke="url(#lineGradient)" strokeWidth="4" strokeDasharray="8 4" />
          <path d="M30% 25% L50% 40%" stroke="url(#lineGradient)" strokeWidth="4" />
          <path d="M70% 25% L50% 40%" stroke="url(#lineGradient)" strokeWidth="4" />
          <path d="M50% 40% L20% 55%" stroke="gray" strokeWidth="2" />
          <path d="M50% 40% L50% 60%" stroke="gray" strokeWidth="2" />
          <path d="M50% 40% L80% 55%" stroke="gray" strokeWidth="2" />
          <path d="M50% 60% L50% 80%" stroke="gray" strokeWidth="2" />
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <Link href={node.status !== "locked" ? "/lesson" : "#"}>
              <motion.div
                whileHover={node.status !== "locked" ? { scale: 1.1 } : {}}
                whileTap={node.status !== "locked" ? { scale: 0.9 } : {}}
                className={`w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-lg transition-all duration-300 z-10 relative ${
                  node.status === "completed"
                    ? "bg-primary border-primary/50 shadow-[0_0_20px_rgba(139,92,246,0.5)] text-white cursor-pointer"
                    : node.status === "active"
                    ? "bg-secondary border-secondary/50 animate-pulse shadow-[0_0_20px_rgba(249,115,22,0.5)] text-white cursor-pointer"
                    : "bg-muted border-border text-muted-foreground cursor-not-allowed grayscale"
                }`}
              >
                <node.icon className="w-7 h-7" />
                
                {/* Active Ripple Effect */}
                {node.status === "active" && (
                  <div className="absolute inset-0 rounded-full border-2 border-secondary animate-ping opacity-75" />
                )}
              </motion.div>
            </Link>
            
            <div className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${
              node.status === "locked" 
                ? "bg-muted/50 border-white/5 text-muted-foreground" 
                : "bg-card/80 border-white/10 text-foreground"
            }`}>
              {node.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
