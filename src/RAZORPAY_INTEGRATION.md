# Razorpay Integration Guide for JobAutometa

## 🎯 Overview

JobAutometa uses **Razorpay** as the payment gateway for processing one-time payments of **$11.99 USD** for dashboard access.

**Important:** 
- ✅ Company registered in **India**
- ✅ Clients are in the **United States**
- ✅ Payment currency: **USD** (US Dollars)
- ✅ Payment method: **Credit/Debit Cards ONLY**
- ❌ No Indian payment methods (UPI, Net Banking, Wallets)

---

## 💳 Payment Flow

```
User Registers → Payment Page → Razorpay Card Form → User Pays → Dashboard Access
```

---

## 🔧 Implementation Details

### **1. Razorpay SDK Loaded**

**Location:** `/index.html`

```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

✅ **Already added to your project**

---

### **2. Payment Page Configuration**

**File:** `/pages/PaymentPage.tsx`

**Razorpay Options (Card-Only Configuration):**
```typescript
const options = {
  key: "YOUR_RAZORPAY_KEY_ID",        // Your Razorpay Key ID
  amount: 1199,                        // Amount in cents (11.99 * 100)
  currency: "USD",                     // US Dollars for US clients
  name: "JobAutometa",
  description: "Dashboard Access - Sponsored Visa Jobs",
  image: "/logo.png",                  // Company logo
  prefill: {
    email: userEmail,                  // Pre-filled from registration
  },
  config: {
    display: {
      blocks: {
        banks: {
          name: "Pay using Credit/Debit Card",
          instruments: [
            {
              method: "card",          // ONLY CARD payments
            },
          ],
        },
      },
      sequence: ["block.banks"],
      preferences: {
        show_default_blocks: false,    // Hide UPI, Net Banking, Wallets
      },
    },
  },
  theme: {
    color: "#0284c7",                  // Sky blue (JobAutometa brand)
  },
  handler: function (response) {
    // Payment successful callback
    console.log("Payment ID:", response.razorpay_payment_id);
    onPaymentSuccess();                // Redirect to dashboard
  },
  modal: {
    ondismiss: function () {
      // User closed modal without paying
      setIsProcessing(false);
    },
  },
};
```

---

## 🚀 Setup Steps

### **Step 1: Get Razorpay Credentials**

1. Sign up at [razorpay.com](https://razorpay.com)
2. Complete KYC (for Indian registered company)
3. Go to **Settings → API Keys**
4. Generate API Keys
5. Copy your **Key ID** and **Key Secret**

**Note:** Since your company is registered in India, you can accept international payments (USD) through Razorpay.

---

### **Step 2: Enable International Payments**

1. Go to Razorpay Dashboard
2. Navigate to **Settings → Payment Methods**
3. Enable **International Cards**
4. Set currency to **USD**
5. Complete additional verification if required

---

### **Step 3: Update Frontend**

**File:** `/pages/PaymentPage.tsx`

Replace line 26:
```typescript
key: "YOUR_RAZORPAY_KEY_ID"
```

With your actual Key ID:
```typescript
key: "rzp_test_XXXXXXXXXXXX"  // Test mode
// OR
key: "rzp_live_XXXXXXXXXXXX"  // Production mode
```

---

## 🎨 Payment Page Features

### **Visual Design**

```
┌────────────────────────────────────────┐
│  LEFT (Blue)       │  RIGHT (White)    │
│                    │                   │
│  ✓ Visa Jobs       │  Payment Info     │
│  ✓ Filters         │                   │
│  ✓ Direct Apply    │  💳 Credit/Debit  │
│  ✓ Daily Updates   │                   │
│  ✓ Lifetime Access │                   │
│                    │  $11.99 USD       │
│  Pay once          │  [Pay $11.99 Now] │
└────────────────────────────────────────┘
```

### **Payment Methods Supported**

✅ **Credit/Debit Cards** - Visa, Mastercard, Amex, Rupay
✅ **International Cards** - For global users

---

## 🔐 Security Features

### **1. Payment Security**
- ✅ PCI DSS Level 1 compliant
- ✅ 256-bit SSL encryption
- ✅ Two-factor authentication
- ✅ Signature verification

### **2. Data Protection**
- ✅ Card details never stored on your server
- ✅ Payment processed securely by Razorpay
- ✅ Webhooks for automated verification

---

## 📊 Payment Flow Diagram

```
User Registration
       ↓
Payment Page Loads
       ↓
User clicks "Pay $11.99 Now"
       ↓
Frontend → Backend: Create order
       ↓
Backend → Razorpay API: Create order
       ↓
Razorpay returns Order ID
       ↓
Frontend opens Razorpay modal
       ↓
User selects payment method
       ↓
User completes payment
       ↓
Razorpay processes payment
       ↓
Payment Success → Callback triggered
       ↓
Frontend → Backend: Verify payment
       ↓
Backend verifies signature
       ↓
If valid: Grant dashboard access
       ↓
Frontend redirects to Dashboard
       ↓
User can browse jobs! ✅
```

---

## 🎯 Testing

### **Test Cards (Razorpay Test Mode)**

**Successful Payment:**
```
Card: 4111 1111 1111 1111
Expiry: Any future date
CVV: Any 3 digits
Name: Any name
```

**Failed Payment:**
```
Card: 4000 0000 0000 0002
```

---

## 💻 Frontend Implementation

### **Update Payment Page to Create Order First**

```typescript
// PaymentPage.tsx
const handleRazorpayPayment = async () => {
  setIsProcessing(true);
  
  try {
    // Step 1: Create order on backend
    const response = await fetch('/api/payment/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email: userEmail,
        amount: 1199 
      }),
    });
    
    const { orderId } = await response.json();
    
    // Step 2: Open Razorpay modal
    const options = {
      key: "YOUR_RAZORPAY_KEY_ID",
      amount: 1199,
      currency: "USD",
      name: "JobAutometa",
      description: "Dashboard Access",
      order_id: orderId,  // Order ID from backend
      prefill: {
        email: userEmail,
      },
      config: {
        display: {
          blocks: {
            banks: {
              name: "Pay using Credit/Debit Card",
              instruments: [
                {
                  method: "card",          // ONLY CARD payments
                },
              ],
            },
          },
          sequence: ["block.banks"],
          preferences: {
            show_default_blocks: false,    // Hide UPI, Net Banking, Wallets
          },
        },
      },
      theme: {
        color: "#0284c7",
      },
      handler: async function (response) {
        // Step 3: Verify payment on backend
        const verifyResponse = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        });
        
        const result = await verifyResponse.json();
        
        if (result.success) {
          onPaymentSuccess(); // Redirect to dashboard
        } else {
          alert('Payment verification failed');
        }
      },
    };
    
    const rzp = new window.Razorpay(options);
    rzp.open();
    
  } catch (error) {
    console.error('Payment error:', error);
    alert('Failed to initiate payment');
  } finally {
    setIsProcessing(false);
  }
};
```

---

## 📝 Environment Variables

**Backend `.env` file:**
```env
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXX
RAZORPAY_KEY_SECRET=YYYYYYYYYYYYYYYY

# For production
# RAZORPAY_KEY_ID=rzp_live_XXXXXXXXXXXX
# RAZORPAY_KEY_SECRET=ZZZZZZZZZZZZZZZZ
```

---

## 🔔 Webhooks (Recommended)

**Set up webhooks for automatic payment notifications:**

1. Go to Razorpay Dashboard → Webhooks
2. Add webhook URL: `https://yourapp.com/api/webhooks/razorpay`
3. Select events:
   - `payment.authorized`
   - `payment.failed`
   - `payment.captured`

**Webhook Handler:**
```javascript
app.post('/api/webhooks/razorpay', (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.headers['x-razorpay-signature'];
  
  // Verify webhook signature
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');
  
  if (signature === expectedSignature) {
    const event = req.body.event;
    const payment = req.body.payload.payment.entity;
    
    if (event === 'payment.captured') {
      // Grant dashboard access to user
      console.log('Payment captured:', payment.id);
    }
  }
  
  res.json({ status: 'ok' });
});
```

---

## ✅ Production Checklist

Before going live:

- [ ] Replace test key with live key
- [ ] Test all payment methods
- [ ] Set up webhooks
- [ ] Implement payment verification
- [ ] Add error handling
- [ ] Set up payment logs
- [ ] Configure refund policy
- [ ] Add receipt generation
- [ ] Test international payments
- [ ] Set up email confirmations

---

## 💰 Pricing Details

**Current Setup:**
- **Amount:** $11.99 USD
- **Type:** One-time payment
- **Access:** Lifetime dashboard access
- **Currency:** USD

**To change amount:**
```typescript
amount: 1199,  // For $11.99
```

---

## 🎉 Summary

✅ **Razorpay SDK loaded** in index.html
✅ **Payment page created** with Razorpay integration
✅ **One-time payment** of $11.99 USD
✅ **Credit/Debit Cards ONLY** supported
✅ **Secure payment flow** implemented
✅ **Modal-based checkout** for better UX
✅ **Auto-redirect** to dashboard after payment
✅ **Compatible with international payment methods** (Credit/Debit Cards)

**Your payment system is ready! Just add your Razorpay API keys and backend verification.** 🚀