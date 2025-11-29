import { motion } from "framer-motion";
import { Play, CheckCircle2, Trophy, Flame, ArrowRight, Star, Zap } from "lucide-react";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/abstract_digital_forge_background_with_glowing_particles.png";
import codeIcon from "@assets/generated_images/3d_icon_for_coding_skill.png";
import langIcon from "@assets/generated_images/3d_icon_for_languages_skill.png";
import bizIcon from "@assets/generated_images/3d_icon_for_business_skill.png";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden min-h-[280px] flex items-center p-8 border border-white/10 shadow-2xl group">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/30 text-secondary text-sm font-medium backdrop-blur-md">
            <Flame className="h-4 w-4 fill-secondary" />
            <span>Daily Streak: 12 Days</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold font-heading leading-tight">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">forge</span> your skills today?
          </h1>
          
          <p className="text-muted-foreground text-lg">
            Your daily quest is waiting. Complete a 5-minute drill to keep your streak alive.
          </p>
          
          <Link href="/lesson">
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] transition-all flex items-center gap-3 active:scale-95">
              <Play className="fill-current" />
              Start Daily Drill
            </button>
          </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Skills Unlocked", value: "7", icon: Star, color: "text-yellow-400" },
          { label: "Lessons Done", value: "142", icon: CheckCircle2, color: "text-green-400" },
          { label: "Total XP", value: "12.4k", icon: Zap, color: "text-purple-400" },
          { label: "League Rank", value: "#4", icon: Trophy, color: "text-orange-400" },
        ].map((stat, i) => (
          <div key={i} className="bg-card/40 border border-white/5 p-4 rounded-2xl backdrop-blur-sm flex flex-col gap-2 hover:bg-card/60 transition-colors">
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
            <div>
              <p className="text-2xl font-bold font-heading">{stat.value}</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Learning */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Continue Learning</h2>
          <button className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              title: "Python Mastery", 
              level: "Level 4", 
              progress: 65, 
              image: codeIcon, 
              color: "from-blue-500/20 to-cyan-500/20",
              border: "group-hover:border-blue-500/50" 
            },
            { 
              title: "Spanish Basics", 
              level: "Level 2", 
              progress: 30, 
              image: langIcon, 
              color: "from-purple-500/20 to-pink-500/20",
              border: "group-hover:border-purple-500/50"
            },
            { 
              title: "Growth Hacking", 
              level: "Level 5", 
              progress: 85, 
              image: bizIcon, 
              color: "from-green-500/20 to-emerald-500/20",
              border: "group-hover:border-green-500/50"
            },
          ].map((item, i) => (
            <Link key={i} href="/lesson">
              <div className={`group relative bg-card border border-white/5 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden ${item.border}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10 flex items-start justify-between mb-4">
                  <div className="bg-background/50 p-3 rounded-xl border border-white/5 backdrop-blur-md shadow-inner">
                    <img src={item.image} alt={item.title} className="w-10 h-10 object-contain" />
                  </div>
                  <div className="bg-secondary/10 text-secondary px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                    {item.level}
                  </div>
                </div>
                
                <div className="relative z-10">
                  <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-white transition-colors">{item.title}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-background/50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${item.progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
