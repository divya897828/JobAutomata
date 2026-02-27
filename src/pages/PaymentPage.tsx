import { useState } from "react";
import { CreditCard, Lock, CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

interface PaymentPageProps {
  onPaymentSuccess: () => void;
  onBack: () => void;
  userEmail?: string;
}

// Razorpay declaration for TypeScript
declare global {
  interface Window {
    Razorpay: any;
  }
}

export function PaymentPage({ onPaymentSuccess, onBack, userEmail }: PaymentPageProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [billingZip, setBillingZip] = useState("");

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    return formatted;
  };

  // Format expiry date as MM/YY
  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + "/" + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "");
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value));
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 4) {
      setExpiryDate(formatExpiryDate(value));
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setCvv(value);
    }
  };

  const handleZipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 10) {
      setBillingZip(value);
    }
  };

  // Razorpay payment handler
  const handleRazorpayPayment = () => {
    setIsProcessing(true);

    // In production, you would first create an order on your backend
    // For now, this opens Razorpay with the prefilled card details

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your Razorpay Key ID
      amount: 1199, // Amount in cents (11.99 * 100)
      currency: "USD",
      name: "JobAutometa",
      description: "Dashboard Access - Sponsored Visa Jobs",
      image: "/logo.png",
      prefill: {
        name: cardName,
        email: userEmail || "",
      },
      config: {
        display: {
          blocks: {
            banks: {
              name: "Pay using Card",
              instruments: [
                {
                  method: "card",
                },
              ],
            },
          },
          sequence: ["block.banks"],
          preferences: {
            show_default_blocks: false,
          },
        },
      },
      theme: {
        color: "#0284c7",
      },
      handler: function (response: any) {
        console.log("Payment ID:", response.razorpay_payment_id);
        console.log("Order ID:", response.razorpay_order_id);
        console.log("Signature:", response.razorpay_signature);
        
        setIsProcessing(false);
        onPaymentSuccess();
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        },
      },
    };

    if (typeof window.Razorpay !== "undefined") {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      alert("Razorpay SDK not loaded. Please check your internet connection.");
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleRazorpayPayment();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-0 bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Left Side - Payment Summary */}
          <div className="bg-gradient-to-br from-sky-600 to-blue-700 p-8 lg:p-12 text-white flex flex-col justify-between">
            <div>
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>

              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">JobAutometa</h1>
                <p className="text-sky-100">Dashboard Access</p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Access Sponsored Visa Jobs</p>
                    <p className="text-sm text-sky-100">Browse thousands of H1B sponsorship opportunities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Advanced Filtering</p>
                    <p className="text-sm text-sky-100">Filter by job type, location, education, and date</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Direct Apply</p>
                    <p className="text-sm text-sky-100">One-click access to company career pages</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Daily Updates</p>
                    <p className="text-sm text-sky-100">New jobs added every day by our team</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">Lifetime Access</p>
                    <p className="text-sm text-sky-100">One-time payment, unlimited access</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sky-100">One-Time Payment</span>
                <span className="text-2xl font-bold">$11.99</span>
              </div>
              <p className="text-xs text-sky-100">Pay once • Access forever</p>
            </div>
          </div>

          {/* Right Side - Payment Form */}
          <div className="p-8 lg:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Complete Your Payment</h2>
              <p className="text-slate-600">Get instant access to the dashboard</p>
              {userEmail && (
                <p className="text-sm text-slate-500 mt-2">Account: {userEmail}</p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Card Details Section */}
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-sky-600" />
                  Card Details
                </h3>

                {/* Card Number */}
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-slate-700 mb-2">
                    Card Number
                  </label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                  />
                </div>

                {/* Cardholder Name */}
                <div>
                  <label htmlFor="cardName" className="block text-sm font-medium text-slate-700 mb-2">
                    Cardholder Name
                  </label>
                  <Input
                    id="cardName"
                    type="text"
                    placeholder="John Doe"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                  />
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-slate-700 mb-2">
                      Expiry Date
                    </label>
                    <Input
                      id="expiryDate"
                      type="text"
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={handleExpiryChange}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-medium text-slate-700 mb-2">
                      CVV
                    </label>
                    <Input
                      id="cvv"
                      type="text"
                      placeholder="123"
                      value={cvv}
                      onChange={handleCvvChange}
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                    />
                  </div>
                </div>

                {/* Billing ZIP Code */}
                <div>
                  <label htmlFor="billingZip" className="block text-sm font-medium text-slate-700 mb-2">
                    Billing ZIP Code
                  </label>
                  <Input
                    id="billingZip"
                    type="text"
                    placeholder="12345"
                    value={billingZip}
                    onChange={handleZipChange}
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-sky-500 focus:ring-2 focus:ring-sky-200 transition-all"
                  />
                </div>
              </div>

              {/* Accepted Cards Display */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border-2 border-sky-200 rounded-xl p-4">
                <p className="text-xs text-slate-600 text-center mb-3">We Accept</p>
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <div className="text-center">
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-xs text-slate-600">Visa</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-xs text-slate-600">Mastercard</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-xs text-slate-600">Amex</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-xs text-slate-600">Discover</p>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-start gap-3">
                <Lock className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">Secure Payment</p>
                  <p className="text-xs text-slate-600">
                    Powered by Razorpay. Your payment is 100% secure and encrypted. We never store your card details.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isProcessing || !cardNumber || !cardName || !expiryDate || !cvv || !billingZip}
                className="w-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-full py-6 font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing Payment...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Lock className="w-5 h-5" />
                    Pay $11.99 Now
                  </span>
                )}
              </Button>

              <p className="text-xs text-center text-slate-500">
                By completing this purchase, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}