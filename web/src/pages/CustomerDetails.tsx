import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, Phone, MapPin, Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";
import { formatCurrency, formatDate, getDayName } from "../utils/currency";

export function CustomerDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { getCustomer, getCustomerEMIs } = useData();

  const customer = getCustomer(id!);
  const emis = getCustomerEMIs(id!).sort((a, b) => 
    new Date(a.emiDate).getTime() - new Date(b.emiDate).getTime()
  );

  if (!customer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Customer not found</p>
          <button
            onClick={() => navigate("/customers")}
            className="mt-4 text-blue-600 font-medium"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const paidEMIs = emis.filter((e) => e.status === "paid");
  const pendingEMIs = emis.filter((e) => e.status !== "paid");
  const overdueEMIs = emis.filter((e) => e.status === "overdue");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 safe-area-top">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/customers")}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {t("customerDetails")}
          </h1>
        </div>
      </div>

      {/* Customer Info Card */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                {customer.name}
              </h2>
              <span
                className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium ${
                  customer.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {t(customer.status)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" />
              <span className="text-sm">{customer.phone}</span>
            </div>
            {customer.address && (
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{customer.address}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Loan Info */}
      <div className="px-4 pb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
          {t("loanInfo")}
        </h3>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{t("totalLoan")}</span>
            <span className="text-base font-semibold text-gray-900">
              {formatCurrency(customer.loanAmount)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{t("emiPerDay")}</span>
            <span className="text-base font-semibold text-gray-900">
              {formatCurrency(customer.emiAmount)}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
            <span className="text-sm text-gray-600">{t("remainingBalance")}</span>
            <span className="text-lg font-bold text-orange-600">
              {formatCurrency(customer.remainingAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* EMI Stats */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-green-700">{paidEMIs.length}</div>
            <div className="text-xs text-green-600 mt-1">{t("paid")}</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-orange-700">{pendingEMIs.length}</div>
            <div className="text-xs text-orange-600 mt-1">{t("pending")}</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
            <div className="text-xl font-bold text-red-700">{overdueEMIs.length}</div>
            <div className="text-xs text-red-600 mt-1">{t("overdue")}</div>
          </div>
        </div>
      </div>

      {/* EMI History */}
      <div className="px-4 pb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
          {t("emiHistory")}
        </h3>
        <div className="space-y-2">
          {emis.map((emi) => (
            <div
              key={emi.id}
              className={`bg-white rounded-lg p-4 shadow-sm border ${
                emi.status === "paid"
                  ? "border-green-200 bg-green-50/30"
                  : emi.status === "overdue"
                  ? "border-red-200 bg-red-50/30"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {emi.status === "paid" ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : emi.status === "overdue" ? (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-orange-600" />
                    )}
                    <span className="font-semibold text-gray-900">
                      {formatDate(emi.emiDate)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {getDayName(emi.emiDate, language)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 ml-7">
                    {formatCurrency(emi.amount)}
                  </div>
                  {emi.paymentDate && (
                    <div className="text-xs text-green-600 ml-7 mt-1">
                      Paid on {formatDate(emi.paymentDate)}
                      {emi.paymentMode && ` • ${emi.paymentMode.toUpperCase()}`}
                    </div>
                  )}
                </div>

                {emi.status !== "paid" && (
                  <Link
                    to={`/customers/${customer.id}/emi/${emi.id}/pay`}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {t("markAsPaid")}
                  </Link>
                )}
              </div>
            </div>
          ))}

          {emis.length === 0 && (
            <div className="bg-white rounded-lg p-8 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No EMI records</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
