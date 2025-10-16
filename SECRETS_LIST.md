# 🔐 Required Environment Variables - Tazapay Integration

## ⚠️ IMPORTANT: Copy These to New Replit
When importing this project to a new Replit account, you MUST manually add these secrets.

### How to Add Secrets in Replit:
1. Open your project
2. Go to **Tools → Secrets** (lock icon)
3. Add each variable below with your actual values

---

## 📋 Complete Secrets List

### Payment Gateway (Tazapay)
```
TAZAPAY_API_KEY              # Your Tazapay API Key
TAZAPAY_API_SECRET           # Your Tazapay API Secret
TAZAPAY_BASE_URL             # Sandbox: https://service-sandbox.tazapay.com
                             # Production: https://service.tazapay.com
```

### Payment URLs
```
TAZAPAY_SUCCESS_URL          # Where to redirect after successful payment
TAZAPAY_CANCEL_URL           # Where to redirect after cancelled payment
TAZAPAY_WEBHOOK_URL          # Webhook endpoint for payment updates
INVOICE_CURRENCY             # USD, EUR, GBP, SGD, etc.
```

### Database (Auto-created by Replit)
```
DATABASE_URL
```
*This will be automatically created when you add a PostgreSQL database in Replit*

### Email Configuration (Optional)
```
SENDGRID_API_KEY          # If using SendGrid for emails
SENDGRID_FROM_EMAIL       # Your sender email
```

### Session Security (Optional)
```
SESSION_SECRET            # Random string for session encryption
```

---

## 📝 Getting Tazapay API Keys

### Sandbox (Testing):
1. Sign up at [Tazapay Sandbox Dashboard](https://dashboard-sandbox.tazapay.com/signup)
2. Verify your email
3. Navigate to: Settings → Integration → API Keys & Developer Docs
4. Copy your API_Key and API_Secret
5. Use base URL: `https://service-sandbox.tazapay.com`

### Production (Live):
1. Sign up at [Tazapay Dashboard](https://dashboard.tazapay.com)
2. Complete KYB (Know Your Business) verification
3. Wait for approval (2-3 business days)
4. Navigate to: Settings → Integration → API Keys & Developer Docs
5. Copy your live API_Key and API_Secret
6. Use base URL: `https://service.tazapay.com`

---

## 🔧 Example Configuration

### Sandbox Environment:
```env
TAZAPAY_API_KEY=test_xxxxxxxxxxxxx
TAZAPAY_API_SECRET=test_secret_xxxxxxxxxxxxx
TAZAPAY_BASE_URL=https://service-sandbox.tazapay.com
TAZAPAY_SUCCESS_URL=https://your-repl.replit.dev/payment-success
TAZAPAY_CANCEL_URL=https://your-repl.replit.dev/payment-cancel
TAZAPAY_WEBHOOK_URL=https://your-repl.replit.dev/api/tazapay/webhook
INVOICE_CURRENCY=USD
```

### Production Environment:
```env
TAZAPAY_API_KEY=live_xxxxxxxxxxxxx
TAZAPAY_API_SECRET=live_secret_xxxxxxxxxxxxx
TAZAPAY_BASE_URL=https://service.tazapay.com
TAZAPAY_SUCCESS_URL=https://evisatr.com.tr/payment-success
TAZAPAY_CANCEL_URL=https://evisatr.com.tr/payment-cancel
TAZAPAY_WEBHOOK_URL=https://evisatr.com.tr/api/tazapay/webhook
INVOICE_CURRENCY=USD
```

---

## 🚨 Security Checklist

- [ ] Never commit `.env` file to GitHub
- [ ] Keep API secrets in password manager
- [ ] Change SESSION_SECRET for each deployment
- [ ] Test in sandbox before going live
- [ ] Configure webhook URL correctly
- [ ] Use HTTPS for all callback URLs
- [ ] Backup secrets before migration

---

## ✅ Verification

After adding all secrets, verify they're loaded:
```bash
# In Replit Shell
echo $TAZAPAY_API_KEY        # Should show your API key
echo $TAZAPAY_BASE_URL       # Should show base URL
echo $DATABASE_URL           # Should show database connection
```

If any variable is empty, it's not configured correctly.

---

## 🌍 Supported Payment Methods

Tazapay supports 80+ payment methods across 170+ countries:
- Credit/Debit Cards (Visa, Mastercard, Amex)
- Local Bank Transfers
- Digital Wallets (PayNow, PromptPay, UPI)
- Wire Transfer
- And more...

---

## 📞 Need Help?
- Check `.env.example` for format reference
- Review `DEPLOYMENT_GUIDE.md` for setup steps
- Tazapay Docs: https://docs.tazapay.com
- All secrets are case-sensitive
