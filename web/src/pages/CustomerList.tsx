import { useState } from "react";
import { Link } from "react-router";
import { Search, Plus, UserCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";
import { formatCurrency } from "../utils/currency";

export function CustomerList() {
  const { t } = useLanguage();
  const { customers } = useData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    const query = searchQuery.toLowerCase();
    return (
      customer.name.toLowerCase().includes(query) ||
      customer.phone.includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-5 py-5 safe-area-top shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 animate-slide-up">
          {t("customerList")}
        </h1>

        {/* Search Bar */}
        <div className="relative animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder={t("searchCustomers")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Customer List */}
      <div className="px-5 py-5 space-y-3">
        {filteredCustomers.length === 0 && (
          <div className="text-center py-16 animate-scale-in">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-soft">
              <UserCircle className="w-12 h-12 text-gray-400 dark:text-gray-600" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-base font-medium">{t("noCustomers")}</p>
          </div>
        )}

        {filteredCustomers.map((customer, index) => (
          <Link
            key={customer.id}
            to={`/customers/${customer.id}`}
            className="animate-slide-up card-hover bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-between active:scale-95 transition-all group"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                {customer.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{customer.name}</h3>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${
                      customer.status === "active"
                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {t(customer.status)}
                  </span>
                </div>
                <p className="text-base text-gray-500 dark:text-gray-400 mb-2">{customer.phone}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("totalLoan")}: <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(customer.loanAmount)}</span>
                  </span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    {t("remaining")}: {formatCurrency(customer.remainingAmount)}
                  </span>
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>

      {/* Floating Add Button with enhanced animation */}
      <Link
        to="/customers/add"
        className="fixed bottom-28 right-5 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:shadow-blue-500/50 hover:scale-110 active:scale-95 transition-all animate-bounce-subtle"
      >
        <Plus className="w-7 h-7" />
      </Link>
    </div>
  );
}