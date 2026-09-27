
import { Home, Music, Play, TrendingUp, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const tabs = [
  { name: "Home", href: "/", icon: Home },
  { name: "Analyzer", href: "/analyzer", icon: Music },
  { name: "Practice", href: "/practice", icon: Play },
  { name: "Progress", href: "/progress", icon: TrendingUp },
  { name: "Account", href: "/account", icon: User },
]

function Bottomnav() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/80 bg-white/80 shadow-[0_-18px_30px_-18px_rgba(10,25,18,0.32)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-2xl items-center justify-around gap-1 px-4 py-2.5">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          const baseClass = "relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-3 py-2 transition-all duration-200";
          const activeClass = "bg-primary/10 text-primary shadow-soft";
          const inactiveClass = "text-muted-foreground hover:bg-muted/60 hover:text-foreground";
          return (
            <Link
              key={tab.name}
              to={tab.href}
              className={baseClass + " " + (isActive ? activeClass : inactiveClass)}
            >
              {isActive && <div className="absolute -top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />}
              <Icon className="mb-1 h-5 w-5" />
              <span className="text-[11px] font-semibold truncate">{tab.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default Bottomnav;
