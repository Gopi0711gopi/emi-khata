import { ChevronRight, Globe, Lock, Database, Info, Sun, Moon, Monitor } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export function Settings() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-5 py-5 safe-area-top">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t("settings")}</h1>
      </div>

      <div className="px-5 py-5 space-y-4">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t("appearance")}</h2>
          </div>
          <div className="p-2.5">
            <button
              onClick={() => setTheme("light")}
              className={`w-full px-4 py-3.5 rounded-xl flex items-center justify-between transition-colors ${
                theme === "light"
                  ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <span className="font-medium text-gray-900 dark:text-white">{t("lightMode")}</span>
              </div>
              {theme === "light" && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`w-full px-4 py-3.5 rounded-xl flex items-center justify-between transition-colors mt-2 ${
                theme === "dark"
                  ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <span className="font-medium text-gray-900 dark:text-white">{t("darkMode")}</span>
              </div>
              {theme === "dark" && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
            <button
              onClick={() => setTheme("auto")}
              className={`w-full px-4 py-3.5 rounded-xl flex items-center justify-between transition-colors mt-2 ${
                theme === "auto"
                  ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Monitor className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <span className="font-medium text-gray-900 dark:text-white">{t("autoMode")}</span>
              </div>
              {theme === "auto" && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Language Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <Globe className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t("language")}</h2>
          </div>
          <div className="p-2.5">
            <button
              onClick={() => setLanguage("en")}
              className={`w-full px-4 py-3.5 rounded-xl flex items-center justify-between transition-colors ${
                language === "en"
                  ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <span className="font-medium text-gray-900 dark:text-white">{t("english")}</span>
              {language === "en" && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
            <button
              onClick={() => setLanguage("bn")}
              className={`w-full px-4 py-3.5 rounded-xl flex items-center justify-between transition-colors mt-2 ${
                language === "bn"
                  ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <span className="font-medium text-gray-900 dark:text-white">{t("bengali")}</span>
              {language === "bn" && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t("appLock")}</h2>
          </div>
          <button className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="text-gray-700 dark:text-gray-300">{t("enablePIN")}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                {t("comingSoon")}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* Backup Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <Database className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t("backup")}</h2>
          </div>
          <button className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="text-gray-700 dark:text-gray-300">Backup Data</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                {t("comingSoon")}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </button>
        </div>

        {/* About Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-2">
            <Info className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t("about")}</h2>
          </div>
          <div className="px-5 py-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-600 dark:text-gray-400">EMI Khata</span>
              <span className="text-gray-900 dark:text-white font-medium">{t("version")}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {language === "en"
                ? "EMI Khata helps you manage your loan business efficiently. Track customer loans, collect EMIs every Saturday & Sunday, and generate reports."
                : "EMI Khata আপনাকে আপনার ঋণ ব্যবসা দক্ষভাবে পরিচালনা করতে সহায়তা করে। গ্রাহক ঋণ ট্র্যাক করুন, প্রতি শনিবার ও রবিবার EMI সংগ্রহ করুন এবং রিপোর্ট তৈরি করুন।"}
            </p>
          </div>
        </div>

        {/* Info Note */}
        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-xl p-4">
          <p className="text-base text-blue-900 dark:text-blue-200">
            {language === "en"
              ? "All your data is stored securely on your device. No internet connection required."
              : "আপনার সমস্ত ডেটা আপনার ডিভাইসে নিরাপদে সংরক্ষণ করা হয়। কোনো ইন্টারনেট সংযোগের প্রয়োজন নেই।"}
          </p>
        </div>
      </div>
    </div>
  );
}
