import { useState } from "react";
import { ArrowLeft, Calculator as CalcIcon, Info } from "lucide-react";
import { useNavigate } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { formatCurrency } from "../utils/currency";

type CalculatorMode = "emi" | "loan" | "installments";

export function Calculator() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  
  const [mode, setMode] = useState<CalculatorMode>("emi");
  
  // For EMI calculation
  const [loanAmount, setLoanAmount] = useState("");
  const [emiAmount, setEmiAmount] = useState("");
  const [numInstallments, setNumInstallments] = useState("");
  
  const [result, setResult] = useState<number | null>(null);

  const calculateEMI = () => {
    const loan = Number(loanAmount);
    const installments = Number(numInstallments);
    
    if (loan > 0 && installments > 0) {
      const emi = Math.ceil(loan / installments);
      setResult(emi);
      setEmiAmount(emi.toString());
    }
  };

  const calculateLoan = () => {
    const emi = Number(emiAmount);
    const installments = Number(numInstallments);
    
    if (emi > 0 && installments > 0) {
      const loan = emi * installments;
      setResult(loan);
      setLoanAmount(loan.toString());
    }
  };

  const calculateInstallments = () => {
    const loan = Number(loanAmount);
    const emi = Number(emiAmount);
    
    if (loan > 0 && emi > 0) {
      const installments = Math.ceil(loan / emi);
      setResult(installments);
      setNumInstallments(installments.toString());
    }
  };

  const handleCalculate = () => {
    setResult(null);
    
    if (mode === "emi") {
      calculateEMI();
    } else if (mode === "loan") {
      calculateLoan();
    } else if (mode === "installments") {
      calculateInstallments();
    }
  };

  const handleClear = () => {
    setLoanAmount("");
    setEmiAmount("");
    setNumInstallments("");
    setResult(null);
  };

  const getEstimatedWeeks = () => {
    const installments = Number(numInstallments);
    if (installments > 0) {
      // 2 collections per week (Sat & Sun)
      const weeks = Math.ceil(installments / 2);
      return weeks;
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-pink-700 dark:from-purple-700 dark:via-purple-800 dark:to-pink-900 text-white px-5 py-6 safe-area-top overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10 flex items-center gap-3 animate-slide-up">
          <button
            onClick={() => navigate("/")}
            className="p-2 -ml-2 hover:bg-purple-500/50 rounded-xl transition-all active:scale-95"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">
            {language === "en" ? "EMI Calculator" : "EMI ক্যালকুলেটর"}
          </h1>
        </div>
      </div>

      {/* Calculator Mode Selection */}
      <div className="px-5 py-5">
        <div className="animate-slide-up bg-white dark:bg-gray-800 rounded-2xl p-2.5 shadow-lg border border-gray-100 dark:border-gray-700" style={{ animationDelay: '0.1s' }}>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setMode("emi");
                setResult(null);
              }}
              className={`py-3.5 px-3 rounded-xl text-base font-semibold transition-all ${
                mode === "emi"
                  ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95"
              }`}
            >
              {language === "en" ? "Find EMI" : "EMI খুঁজুন"}
            </button>
            <button
              onClick={() => {
                setMode("loan");
                setResult(null);
              }}
              className={`py-3.5 px-3 rounded-xl text-base font-semibold transition-all ${
                mode === "loan"
                  ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95"
              }`}
            >
              {language === "en" ? "Find Loan" : "ঋণ খুঁজুন"}
            </button>
            <button
              onClick={() => {
                setMode("installments");
                setResult(null);
              }}
              className={`py-3.5 px-3 rounded-xl text-base font-semibold transition-all ${
                mode === "installments"
                  ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95"
              }`}
            >
              {language === "en" ? "Find Days" : "দিন খুঁজুন"}
            </button>
          </div>
        </div>
      </div>

      {/* Calculator Form */}
      <div className="px-5 pb-5 space-y-5">
        {/* Loan Amount Input */}
        {mode !== "loan" && (
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {language === "en" ? "Loan Amount" : "ঋণের পরিমাণ"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium text-xl">
                ₹
              </span>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition-all text-gray-900 dark:text-white shadow-lg"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        )}

        {/* EMI Amount Input */}
        {mode !== "emi" && (
          <div className="animate-slide-up" style={{ animationDelay: mode !== "loan" ? '0.3s' : '0.2s' }}>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {language === "en" ? "EMI Amount (Per Collection)" : "EMI পরিমাণ (প্রতি সংগ্রহ)"}
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium text-xl">
                ₹
              </span>
              <input
                type="number"
                value={emiAmount}
                onChange={(e) => setEmiAmount(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition-all text-gray-900 dark:text-white shadow-lg"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        )}

        {/* Number of Installments Input */}
        {mode !== "installments" && (
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {language === "en" ? "Number of Collections (Sat/Sun)" : "সংগ্রহের সংখ্যা (শনি/রবি)"}
            </label>
            <input
              type="number"
              value={numInstallments}
              onChange={(e) => setNumInstallments(e.target.value)}
              className="w-full px-4 py-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 transition-all text-gray-900 dark:text-white shadow-lg"
              placeholder="0"
              min="0"
            />
          </div>
        )}

        {/* Info Box */}
        <div className="animate-slide-up glass border border-purple-200 dark:border-purple-700 rounded-2xl p-4 flex items-start gap-3 shadow-lg" style={{ animationDelay: '0.4s' }}>
          <Info className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
          <div className="text-base text-gray-900 dark:text-white">
            {mode === "emi" && (
              <p>
                {language === "en"
                  ? "Calculate the EMI amount per collection based on total loan and number of collections."
                  : "মোট ঋণ এবং সংগ্রহের সংখ্যার উপর ভিত্তি করে প্রতি সংগ্রহে EMI পরিমাণ গণনা করুন।"}
              </p>
            )}
            {mode === "loan" && (
              <p>
                {language === "en"
                  ? "Calculate total loan amount based on EMI per collection and number of collections."
                  : "প্রতি সংগ্রহে EMI এবং সংগ্রহের সংখ্যার উপর ভিত্তি করে মোট ঋণের পরিমাণ গণনা করুন।"}
              </p>
            )}
            {mode === "installments" && (
              <p>
                {language === "en"
                  ? "Calculate number of collections needed based on loan amount and EMI per collection."
                  : "ঋণের পরিমাণ এবং প্রতি সংগ্রহে EMI এর উপর ভিত্তি করে প্রয়োজনীয় সংগ্রহের সংখ্যা গণনা করুন।"}
              </p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <button
            onClick={handleClear}
            className="flex-1 px-4 py-4 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-2xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all text-base shadow-lg border border-gray-200 dark:border-gray-700"
          >
            {language === "en" ? "Clear" : "মুছুন"}
          </button>
          <button
            onClick={handleCalculate}
            className="flex-1 px-4 py-4 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 text-base shadow-lg"
          >
            <CalcIcon className="w-5 h-5" />
            {language === "en" ? "Calculate" : "গণনা করুন"}
          </button>
        </div>

        {/* Result Display */}
        {result !== null && (
          <div className="animate-scale-in bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse-soft"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
            
            <div className="text-center relative z-10">
              <div className="text-base opacity-90 mb-3 font-medium">
                {mode === "emi" && (language === "en" ? "EMI Amount Per Collection" : "প্রতি সংগ্রহে EMI পরিমাণ")}
                {mode === "loan" && (language === "en" ? "Total Loan Amount" : "মোট ঋণের পরিমাণ")}
                {mode === "installments" && (language === "en" ? "Number of Collections" : "সংগ্রহের সংখ্যা")}
              </div>
              <div className="text-5xl font-bold mb-4">
                {mode === "installments" ? result : formatCurrency(result)}
              </div>
              
              {/* Additional Info */}
              {mode === "emi" && numInstallments && (
                <div className="text-base opacity-90 space-y-2 border-t border-white/20 pt-4">
                  <p>
                    {language === "en" ? "Estimated Duration:" : "আনুমানিক সময়কাল:"}{" "}
                    <span className="font-bold">{getEstimatedWeeks()} {language === "en" ? "weeks" : "সপ্তাহ"}</span>
                  </p>
                  <p>
                    {language === "en" ? "Total Collections:" : "মোট সংগ্রহ:"}{" "}
                    <span className="font-bold">{numInstallments}</span>
                  </p>
                </div>
              )}
              
              {mode === "loan" && numInstallments && (
                <div className="text-base opacity-90 space-y-2 border-t border-white/20 pt-4">
                  <p>
                    {language === "en" ? "Estimated Duration:" : "আনুমানিক সময়কাল:"}{" "}
                    <span className="font-bold">{getEstimatedWeeks()} {language === "en" ? "weeks" : "সপ্তাহ"}</span>
                  </p>
                </div>
              )}
              
              {mode === "installments" && (
                <div className="text-base opacity-90 space-y-2 border-t border-white/20 pt-4">
                  <p>
                    {language === "en" ? "Estimated Duration:" : "আনুমানিক সময়কাল:"}{" "}
                    <span className="font-bold">
                      {Math.ceil(result / 2)} {language === "en" ? "weeks" : "সপ্তাহ"}
                    </span>
                  </p>
                  <p className="text-sm opacity-75 mt-2">
                    {language === "en" 
                      ? "(2 collections per week: Saturday & Sunday)" 
                      : "(প্রতি সপ্তাহে ২টি সংগ্রহ: শনিবার ও রবিবার)"}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}