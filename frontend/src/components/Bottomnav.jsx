
import { Home, Music, Play, TrendingUp } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const tabs = [
  { name: "Home", href: "/", icon: Home },
  { name: "Analyzer", href: "/analyzer", icon: Music },
  { name: "Practice", href: "/practice", icon: Play },
  { name: "Progress", href: "/progress", icon: TrendingUp },
]

function Bottomnav() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/70 bg-card/95 shadow-[0_-8px_24px_rgba(25,50,45,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-lg items-center justify-around gap-1 px-4 py-2">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          const baseClass = "relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl px-3 py-2 transition-all duration-300";
          const activeClass = "bg-primary/10 text-primary shadow-soft";
          const inactiveClass = "text-muted-foreground hover:bg-muted/70 hover:text-foreground";
          return (
            <Link
              key={tab.name}
              to={tab.href}
              className={baseClass + " " + (isActive ? activeClass : inactiveClass)}
            >
              {isActive && <div className="absolute -top-1 w-1 h-1 bg-primary rounded-full"></div>}
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium truncate">{tab.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default Bottomnav;
