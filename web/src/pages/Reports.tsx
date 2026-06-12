import { useState } from "react";
import { Calendar, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";
import { formatCurrency, formatDate } from "../utils/currency";

type ReportType = "daily" | "weekly" | "monthly";

export function Reports() {
  const { t } = useLanguage();
  const { emis, customers, getCustomer } = useData();
  const [reportType, setReportType] = useState<ReportType>("weekly");
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return date.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState(() => {
    return new Date().toISOString().split("T")[0];
  });

  // Filter EMIs by date range
  const filteredEMIs = emis.filter((emi) => {
    return emi.emiDate >= startDate && emi.emiDate <= endDate;
  });

  const paidEMIs = filteredEMIs.filter((e) => e.status === "paid");
  const pendingEMIs = filteredEMIs.filter((e) => e.status !== "paid");
  const overdueEMIs = filteredEMIs.filter((e) => e.status === "overdue");

  const totalCollection = paidEMIs.reduce((sum, emi) => sum + emi.amount, 0);
  const pendingAmount = pendingEMIs.reduce((sum, emi) => sum + emi.amount, 0);

  const handleQuickFilter = (type: ReportType) => {
    setReportType(type);
    const end = new Date();
    const start = new Date();

    if (type === "daily") {
      start.setDate(end.getDate());
    } else if (type === "weekly") {
      start.setDate(end.getDate() - 7);
    } else if (type === "monthly") {
      start.setMonth(end.getMonth() - 1);
    }

    setStartDate(start.toISOString().split("T")[0]);
    setEndDate(end.toISOString().split("T")[0]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 safe-area-top">
        <h1 className="text-xl font-bold text-gray-900">{t("reports")}</h1>
      </div>

      {/* Quick Filters */}
      <div className="px-4 py-4">
        <div className="flex gap-2">
          <button
            onClick={() => handleQuickFilter("daily")}
            className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              reportType === "daily"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {t("daily")}
          </button>
          <button
            onClick={() => handleQuickFilter("weekly")}
            className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              reportType === "weekly"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {t("weekly")}
          </button>
          <button
            onClick={() => handleQuickFilter("monthly")}
            className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors ${
              reportType === "monthly"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {t("monthly")}
          </button>
        </div>
      </div>

      {/* Date Range Selector */}
      <div className="px-4 pb-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-sm font-medium text-gray-700 mb-3">
            {t("selectDateRange")}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                {t("from")}
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                {t("to")}
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="px-4 pb-4 space-y-3">
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100 text-sm">{t("totalCollection")}</span>
            <TrendingUp className="w-5 h-5 text-green-100" />
          </div>
          <div className="text-2xl font-bold">{formatCurrency(totalCollection)}</div>
          <div className="text-green-100 text-xs mt-1">
            {paidEMIs.length} EMI{paidEMIs.length !== 1 ? "s" : ""} {t("paid")}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 border border-orange-200 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-orange-600" />
              <span className="text-orange-900 text-xs font-medium">
                {t("pending")}
              </span>
            </div>
            <div className="text-lg font-bold text-orange-700">
              {formatCurrency(pendingAmount)}
            </div>
            <div className="text-orange-600 text-xs mt-1">
              {pendingEMIs.length} EMI{pendingEMIs.length !== 1 ? "s" : ""}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-red-200 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-red-600" />
              <span className="text-red-900 text-xs font-medium">
                {t("overdue")}
              </span>
            </div>
            <div className="text-lg font-bold text-red-700">
              {overdueEMIs.length}
            </div>
            <div className="text-red-600 text-xs mt-1">
              {formatCurrency(
                overdueEMIs.reduce((sum, emi) => sum + emi.amount, 0)
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pending EMIs List */}
      {pendingEMIs.length > 0 && (
        <div className="px-4 pb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            {t("pendingEMIs")}
          </h3>
          <div className="space-y-2">
            {pendingEMIs.slice(0, 10).map((emi) => {
              const customer = getCustomer(emi.customerId);
              if (!customer) return null;

              return (
                <div
                  key={emi.id}
                  className={`bg-white rounded-lg p-3 shadow-sm border ${
                    emi.status === "overdue"
                      ? "border-red-200 bg-red-50/30"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">
                        {customer.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {formatDate(emi.emiDate)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        {formatCurrency(emi.amount)}
                      </div>
                      {emi.status === "overdue" && (
                        <span className="text-xs text-red-600 font-medium">
                          {t("overdue")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Paid EMIs */}
      {paidEMIs.length > 0 && (
        <div className="px-4 pb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            Recent Payments
          </h3>
          <div className="space-y-2">
            {paidEMIs.slice(-5).reverse().map((emi) => {
              const customer = getCustomer(emi.customerId);
              if (!customer) return null;

              return (
                <div
                  key={emi.id}
                  className="bg-white rounded-lg p-3 shadow-sm border border-green-200 bg-green-50/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900">
                          {customer.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {emi.paymentDate && formatDate(emi.paymentDate)}
                          {emi.paymentMode && ` • ${emi.paymentMode.toUpperCase()}`}
                        </div>
                      </div>
                    </div>
                    <div className="font-semibold text-gray-900">
                      {formatCurrency(emi.amount)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {filteredEMIs.length === 0 && (
        <div className="px-4 pb-4">
          <div className="bg-white rounded-lg p-8 text-center">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No EMI data for selected period</p>
          </div>
        </div>
      )}
    </div>
  );
}
