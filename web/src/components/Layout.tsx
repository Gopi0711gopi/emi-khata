import { Outlet, Link, useLocation } from "react-router";
import { Home, Users, FileText, Settings as SettingsIcon, Calculator as CalcIcon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Layout() {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { path: "/", icon: Home, label: t("dashboard") },
    { path: "/customers", icon: Users, label: t("customers") },
    { path: "/calculator", icon: CalcIcon, label: t("calculator") },
    { path: "/reports", icon: FileText, label: t("reports") },
    { path: "/settings", icon: SettingsIcon, label: t("settings") },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      {/* Main Content */}
      <main className="max-w-2xl mx-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation with glass effect */}
      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-gray-200/50 dark:border-gray-700/50 safe-area-bottom backdrop-blur-xl shadow-2xl">
        <div className="max-w-2xl mx-auto px-2 py-2.5">
          <div className="flex justify-around items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all ${
                    active
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/30 scale-105"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:scale-105"
                  }`}
                >
                  <Icon className={`w-6 h-6 transition-transform ${active ? 'animate-bounce-subtle' : ''}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}