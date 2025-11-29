import { LayoutDashboard, Network, Trophy, User, Zap, BookOpen } from "lucide-react";
import { Link, useLocation } from "wouter";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: Network, label: "Skill Tree", path: "/tree" },
    { icon: BookOpen, label: "Learn", path: "/lesson" }, // Quick access to current lesson
    { icon: Trophy, label: "Quests", path: "/quests" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-hidden font-sans selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-sidebar/50 backdrop-blur-xl p-6 relative z-20">
        <div className="flex items-center gap-2 mb-10">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-secondary to-orange-600 flex items-center justify-center forge-glow">
            <Zap className="text-white h-5 w-5" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold font-heading tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            SkillForge
          </h1>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer group ${
                    isActive
                      ? "bg-primary/20 text-primary border border-primary/20 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 transition-transform duration-300 ${
                      isActive ? "scale-110" : "group-hover:scale-110"
                    }`}
                  />
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-border/50">
          <div className="bg-card/50 rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600" />
              <div>
                <p className="font-medium text-sm">Alex Chen</p>
                <p className="text-xs text-muted-foreground">Lvl 12 • 2,450 XP</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center px-4 sticky top-0 z-30 justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-secondary to-orange-600 flex items-center justify-center">
            <Zap className="text-white h-5 w-5" fill="currentColor" />
          </div>
          <span className="font-bold font-heading text-xl">SkillForge</span>
        </div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600" />
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Background ambient glow */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[100px]" />
        </div>
        
        <div className="relative z-10 p-4 md:p-8 max-w-6xl mx-auto pb-24 md:pb-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border h-20 pb-4 z-30 px-6 flex justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <div
                className={`flex flex-col items-center gap-1 transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-all ${isActive ? "bg-primary/10" : ""}`}>
                  <Icon className={`h-6 w-6 ${isActive ? "fill-current/20" : ""}`} />
                </div>
                <span className="text-[10px] font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
