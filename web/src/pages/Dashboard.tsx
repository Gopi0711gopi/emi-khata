import { Link } from "react-router";
import { ArrowRight, Calendar, AlertCircle, TrendingUp, Wallet, PiggyBank } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";
import { formatCurrency } from "../utils/currency";

export function Dashboard() {
  const { t, language } = useLanguage();
  const { getDashboardStats, getTodaysEMIs, customers, getCustomer } = useData();
  
  const stats = getDashboardStats();
  const todaysEMIs = getTodaysEMIs();
  const today = new Date();
  const isWeekend = today.getDay() === 0 || today.getDay() === 6;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Header with animated gradient */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 dark:from-blue-700 dark:via-blue-800 dark:to-purple-900 text-white px-5 py-8 safe-area-top overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2 animate-slide-up">EMI Khata</h1>
          <p className="text-blue-100 dark:text-blue-200 text-base animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {new Date().toLocaleDateString(language === "bn" ? "bn-IN" : "en-IN", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Stats Cards with staggered animation */}
      <div className="px-5 py-5 space-y-4">
        <div className="animate-slide-up card-hover bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-2xl p-5 shadow-lg text-white" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="text-sm opacity-90">{t("totalLoanGiven")}</div>
            </div>
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <div className="text-3xl font-bold">
            {formatCurrency(stats.totalLoanGiven)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="animate-slide-up card-hover bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700 group" style={{ animationDelay: '0.2s' }}>
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">{t("totalEMICollected")}</div>
            <div className="text-xl font-bold text-green-600 dark:text-green-400">
              {formatCurrency(stats.totalEMICollected)}
            </div>
          </div>

          <div className="animate-slide-up card-hover bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700 group" style={{ animationDelay: '0.3s' }}>
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <PiggyBank className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">{t("pendingAmount")}</div>
            <div className="text-xl font-bold text-orange-600 dark:text-orange-400">
              {formatCurrency(stats.pendingAmount)}
            </div>
          </div>
        </div>
      </div>

      {/* Today's EMI Section */}
      <div className="px-5 py-3">
        <div className="flex items-center justify-between mb-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t("todaysEMI")}</h2>
          <Link
            to="/customers"
            className="text-blue-600 dark:text-blue-400 text-base font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            {t("viewAll")}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {!isWeekend && (
          <div className="animate-scale-in glass border border-blue-200 dark:border-blue-700 rounded-2xl p-5 flex items-start gap-3 mb-4 shadow-lg" style={{ animationDelay: '0.5s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-bounce-subtle">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-base text-gray-900 dark:text-white font-semibold mb-1">
                {t("noEMIToday")}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{t("emiNote")}</p>
            </div>
          </div>
        )}

        {isWeekend && todaysEMIs.length === 0 && (
          <div className="animate-scale-in glass border border-green-200 dark:border-green-700 rounded-2xl p-5 text-center shadow-lg" style={{ animationDelay: '0.5s' }}>
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-base text-gray-900 dark:text-white font-semibold">
              {t("allEMIPaid")}
            </p>
          </div>
        )}

        {isWeekend && todaysEMIs.length > 0 && (
          <div className="space-y-3">
            {todaysEMIs.map((emi, index) => {
              const customer = getCustomer(emi.customerId);
              if (!customer) return null;

              return (
                <Link
                  key={emi.id}
                  to={`/customers/${customer.id}`}
                  className="animate-slide-up card-hover bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-between active:scale-95 transition-transform"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {customer.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">
                        {customer.name}
                      </h3>
                      <p className="text-base text-gray-500 dark:text-gray-400">{customer.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {formatCurrency(emi.amount)}
                    </div>
                    {emi.status === "overdue" && (
                      <span className="inline-flex items-center gap-1 text-sm text-red-600 dark:text-red-400 font-medium mt-1">
                        <AlertCircle className="w-4 h-4" />
                        {t("overdue")}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Info */}
      {customers.length === 0 && (
        <div className="px-5 py-8 text-center">
          <div className="animate-scale-in bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-2xl border border-gray-100 dark:border-gray-700" style={{ animationDelay: '0.6s' }}>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {t("noCustomers")}
            </h3>
            <p className="text-base text-gray-500 dark:text-gray-400 mb-6">{t("emiScheduleNote")}</p>
            <Link
              to="/customers/add"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 active:scale-95 transition-all text-base"
            >
              {t("addCustomer")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function Users(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}
