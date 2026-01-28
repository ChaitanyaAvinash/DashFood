import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  BarChart3, 
  Leaf, 
  Menu, 
  Bell, 
  Search,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ShellProps {
  children: ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [location] = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Operational", href: "/" },
    { icon: BarChart3, label: "Business", href: "/business" },
    { icon: Leaf, label: "Sustainability", href: "/sustainability" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border hidden md:flex flex-col bg-card fixed h-full z-10">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/25">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight">DashFood</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
              location === item.href 
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 translate-x-1" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-1"
            )}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
          
          <div className="pt-8 mt-8 border-t border-border">
            <h4 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Settings</h4>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 font-medium text-left">
              <Settings className="w-5 h-5" />
              Preferences
            </button>
          </div>
        </nav>

        <div className="p-6">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-4 border border-primary/10">
            <h5 className="font-semibold text-sm mb-1">Pro Insights</h5>
            <p className="text-xs text-muted-foreground mb-3">Unlock advanced analytics and AI predictions.</p>
            <button className="w-full py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all">
              Upgrade Plan
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-20 px-8 flex items-center justify-between">
          <div className="md:hidden">
            <Menu className="w-6 h-6 text-muted-foreground" />
          </div>
          
          <div className="hidden md:flex items-center gap-4 bg-muted/50 px-4 py-2 rounded-xl border border-transparent focus-within:border-primary/20 focus-within:bg-background transition-all w-96">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search metrics, agents, or cities..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-background"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-emerald-400 ring-2 ring-background shadow-lg" />
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
