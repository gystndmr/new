/**
 * Tazapay Payment Gateway Routes
 * 
 * Handles payment processing endpoints
 */

import { type Express } from "express";
import { tazapayClient } from "./tazapayClient";
import { storage } from "../storage";

export function registerTazapayRoutes(app: Express) {
  console.log('[Tazapay] Registering payment routes');

  /**
   * Create payment checkout session
   * POST /api/tazapay/create-checkout
   */
  app.post("/api/tazapay/create-checkout", async (req, res) => {
    try {
      const {
        orderRef,
        amount, // in cents
        currency = 'USD',
        customerName,
        customerEmail,
        customerCountry,
        description,
        paymentType // 'visa' or 'insurance'
      } = req.body;

      // Validation
      if (!orderRef || !amount || !customerName || !customerEmail || !customerCountry) {
        return res.status(400).json({
          status: 'error',
          message: 'Missing required fields: orderRef, amount, customerName, customerEmail, customerCountry'
        });
      }

      console.log('[Tazapay] Creating checkout:', {
        orderRef,
        amount,
        currency,
        email: customerEmail,
        type: paymentType
      });

      // Construct success and cancel URLs
      const baseUrl = `https://${req.headers.host}` || process.env.TAZAPAY_SUCCESS_URL?.replace('/payment-success', '');
      const successUrl = `${baseUrl}/payment-success?orderRef=${orderRef}&type=${paymentType}`;
      const cancelUrl = `${baseUrl}/payment-cancel?orderRef=${orderRef}&type=${paymentType}`;

      // Create checkout session with Tazapay
      const checkoutResponse = await tazapayClient.createCheckout({
        customer_details: {
          name: customerName,
          email: customerEmail,
          country: customerCountry
        },
        invoice_currency: currency,
        amount: amount,
        transaction_description: description || `${paymentType === 'visa' ? 'Turkey E-Visa' : 'Travel Insurance'} - Order ${orderRef}`,
        success_url: successUrl,
        cancel_url: cancelUrl,
        reference_id: orderRef,
        // Allow all payment methods except wire transfer (too slow)
        remove_payment_methods: ['wire_transfer']
      });

      // Store checkout ID in application record for later reference
      if (paymentType === 'visa') {
        // For visa applications - update with checkout ID
        const applications = await storage.getApplications();
        const application = applications.find(app => app.applicationNumber === orderRef);
        if (application) {
          // Store checkout ID in application metadata (you may need to add this field to schema)
          console.log('[Tazapay] Associated checkout with visa application:', {
            orderRef,
            checkoutId: checkoutResponse.data.id
          });
        }
      } else if (paymentType === 'insurance') {
        // For insurance applications
        const insuranceApps = await storage.getInsuranceApplications();
        const application = insuranceApps.find(app => app.applicationNumber === orderRef);
        if (application) {
          console.log('[Tazapay] Associated checkout with insurance application:', {
            orderRef,
            checkoutId: checkoutResponse.data.id
          });
        }
      }

      // Return checkout URL to frontend
      return res.json({
        status: 'success',
        data: {
          checkoutUrl: checkoutResponse.data.url,
          checkoutId: checkoutResponse.data.id,
          token: checkoutResponse.data.token,
          paymentStatus: checkoutResponse.data.payment_status
        }
      });

    } catch (error: any) {
      console.error('[Tazapay] Checkout creation error:', error);
      return res.status(500).json({
        status: 'error',
        message: error.message || 'Failed to create payment session'
      });
    }
  });

  /**
   * Handle Tazapay webhook for payment status updates
   * POST /api/tazapay/webhook
   */
  app.post("/api/tazapay/webhook", async (req, res) => {
    try {
      console.log('[Tazapay] Webhook received:', JSON.stringify(req.body).substring(0, 200));

      const {
        event_type,
        data
      } = req.body;

      // Tazapay webhook events: payment_status_updated, checkout_completed, etc.
      if (event_type === 'payment_status_updated' || event_type === 'checkout_completed') {
        const {
          txn_no,
          payment_status,
          reference_id, // Our orderRef
          amount,
          invoice_currency
        } = data;

        console.log('[Tazapay] Payment status update:', {
          orderRef: reference_id,
          status: payment_status,
          txnNo: txn_no,
          amount
        });

        // Update application payment status
        if (reference_id) {
          // Check if it's a visa application
          const applications = await storage.getApplications();
          const application = applications.find(app => app.applicationNumber === reference_id);

          if (application) {
            const paymentStatus = payment_status === 'paid' ? 'succeeded' : 
                                 payment_status === 'failed' ? 'failed' : 'pending';
            
            await storage.updateApplicationPaymentStatus(reference_id, paymentStatus);
            console.log('[Tazapay] Updated visa application payment status:', {
              orderRef: reference_id,
              status: paymentStatus
            });
          } else {
            // Check insurance applications
            const insuranceApps = await storage.getInsuranceApplications();
            const insuranceApp = insuranceApps.find(app => app.applicationNumber === reference_id);

            if (insuranceApp) {
              const paymentStatus = payment_status === 'paid' ? 'succeeded' : 
                                   payment_status === 'failed' ? 'failed' : 'pending';
              
              await storage.updateInsuranceApplicationPaymentStatus(reference_id, paymentStatus);
              console.log('[Tazapay] Updated insurance application payment status:', {
                orderRef: reference_id,
                status: paymentStatus
              });
            }
          }
        }
      }

      // Always respond with 200 OK to acknowledge webhook
      return res.json({ status: 'success', message: 'Webhook processed' });

    } catch (error: any) {
      console.error('[Tazapay] Webhook processing error:', error);
      // Still return 200 to prevent Tazapay from retrying
      return res.status(200).json({ status: 'error', message: error.message });
    }
  });

  /**
   * Check payment status by checkout ID
   * GET /api/tazapay/status/:checkoutId
   */
  app.get("/api/tazapay/status/:checkoutId", async (req, res) => {
    try {
      const { checkoutId } = req.params;

      console.log('[Tazapay] Checking payment status:', checkoutId);

      const statusResponse = await tazapayClient.getPaymentStatus(checkoutId);

      return res.json({
        status: 'success',
        data: {
          paymentStatus: statusResponse.data.payment_status,
          amount: statusResponse.data.amount,
          currency: statusResponse.data.invoice_currency,
          transactionNumber: statusResponse.data.txn_no
        }
      });

    } catch (error: any) {
      console.error('[Tazapay] Status check error:', error);
      return res.status(500).json({
        status: 'error',
        message: error.message || 'Failed to fetch payment status'
      });
    }
  });

  console.log('[Tazapay] Routes registered successfully');
}
