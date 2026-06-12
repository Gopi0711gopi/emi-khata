import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useData } from "../context/DataContext";

export function AddCustomer() {
  const { t } = useLanguage();
  const { addCustomer } = useData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    loanAmount: "",
    emiAmount: "",
    startDate: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!formData.loanAmount || Number(formData.loanAmount) <= 0) {
      newErrors.loanAmount = "Valid loan amount is required";
    }

    if (!formData.emiAmount || Number(formData.emiAmount) <= 0) {
      newErrors.emiAmount = "Valid EMI amount is required";
    }

    if (Number(formData.emiAmount) > Number(formData.loanAmount)) {
      newErrors.emiAmount = "EMI amount cannot be greater than loan amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    addCustomer({
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      loanAmount: Number(formData.loanAmount),
      emiAmount: Number(formData.emiAmount),
      startDate: formData.startDate,
    });

    navigate("/customers");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-5 safe-area-top">
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors active:bg-gray-200"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {t("addNewCustomer")}
          </h1>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-5 py-5 space-y-5">
        {/* Name */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("name")} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={`w-full px-4 py-3.5 bg-white border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter customer name"
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("phone")} <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })
            }
            maxLength={10}
            className={`w-full px-4 py-3.5 bg-white border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="10 digit mobile number"
          />
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("address")}
          </label>
          <textarea
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            rows={3}
            className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Enter address (optional)"
          />
        </div>

        {/* Loan Amount */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("loanAmount")} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-lg">
              ₹
            </span>
            <input
              type="number"
              value={formData.loanAmount}
              onChange={(e) =>
                setFormData({ ...formData, loanAmount: e.target.value })
              }
              className={`w-full pl-12 pr-4 py-3.5 bg-white border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.loanAmount ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="0"
              min="0"
            />
          </div>
          {errors.loanAmount && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.loanAmount}
            </p>
          )}
        </div>

        {/* EMI Amount */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("emiAmount")} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-lg">
              ₹
            </span>
            <input
              type="number"
              value={formData.emiAmount}
              onChange={(e) =>
                setFormData({ ...formData, emiAmount: e.target.value })
              }
              className={`w-full pl-12 pr-4 py-3.5 bg-white border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.emiAmount ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="0"
              min="0"
            />
          </div>
          {errors.emiAmount && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.emiAmount}
            </p>
          )}
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            {t("startDate")} <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({ ...formData, startDate: e.target.value })
            }
            className="w-full px-4 py-3.5 bg-white border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Info Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-base text-blue-900">{t("emiScheduleNote")}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 px-4 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors text-base active:bg-gray-300"
          >
            {t("cancel")}
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors text-base active:bg-blue-800"
          >
            {t("save")}
          </button>
        </div>
      </form>
    </div>
  );
}