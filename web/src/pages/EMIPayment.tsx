import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";
import { formatCurrency, formatDate } from "../utils/currency";

export function EMIPayment() {
  const { customerId, emiId } = useParams<{ customerId: string; emiId: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { getCustomer, getEMI, markEMIPaid } = useData();

  const [paymentMode, setPaymentMode] = useState<"cash" | "upi">("cash");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const customer = getCustomer(customerId!);
  const emi = getEMI(emiId!);

  if (!customer || !emi) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Invalid payment request</p>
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

  const handlePayment = () => {
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      markEMIPaid(emiId!, paymentMode);
      setIsProcessing(false);
      setIsSuccess(true);

      // Navigate back after showing success
      setTimeout(() => {
        navigate(`/customers/${customerId}`);
      }, 1500);
    }, 800);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl p-8 shadow-lg text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {t("paymentSuccess")}
          </h2>
          <p className="text-gray-600">
            {formatCurrency(emi.amount)} received from {customer.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 safe-area-top">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/customers/${customerId}`)}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {t("emiPayment")}
          </h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Payment Details Card */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 space-y-4">
          <div>
            <div className="text-sm text-gray-500 mb-1">{t("customer")}</div>
            <div className="text-lg font-semibold text-gray-900">
              {customer.name}
            </div>
            <div className="text-sm text-gray-600">{customer.phone}</div>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <div className="text-sm text-gray-500 mb-1">{t("emiDate")}</div>
            <div className="text-base font-medium text-gray-900">
              {formatDate(emi.emiDate)}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <div className="text-sm text-gray-500 mb-2">{t("amount")}</div>
            <div className="text-3xl font-bold text-gray-900">
              {formatCurrency(emi.amount)}
            </div>
          </div>
        </div>

        {/* Payment Mode Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t("paymentMode")}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMode("cash")}
              className={`p-4 border-2 rounded-xl font-medium transition-all ${
                paymentMode === "cash"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              }`}
            >
              {t("cash")}
            </button>
            <button
              type="button"
              onClick={() => setPaymentMode("upi")}
              className={`p-4 border-2 rounded-xl font-medium transition-all ${
                paymentMode === "upi"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              }`}
            >
              {t("upi")}
            </button>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isProcessing ? "Processing..." : t("confirmPayment")}
        </button>
      </div>
    </div>
  );
}
