import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FileCode2, Home, FileSearch, Eye, History, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const Navigation = () => {
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/import", icon: FileSearch, label: "Import" },
    { path: "/explorer", icon: FileCode2, label: "Explorer" },
    { path: "/preview", icon: Eye, label: "Preview" },
    { path: "/history", icon: History, label: "History" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-accent to-highlight flex items-center justify-center">
              <FileCode2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">TestGen</span>
          </Link>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "gap-2 transition-all duration-200",
                        isActive && "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                      )}
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="hidden md:inline">{item.label}</span>
                    </Button>
                  </Link>
                );
              })
            ) : null}

            {/* Right side: login or user/logout */}
            {!isAuthenticated ? (
              <Link to="/auth">
                <Button variant="default" size="sm">Войти</Button>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-sm text-muted-foreground">{user}</div>
                <Button variant="outline" size="sm" onClick={logout}>Выйти</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
