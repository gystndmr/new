/**
 * Tazapay Payment Gateway Client
 * 
 * Handles payment processing through Tazapay API
 * Documentation: https://docs.tazapay.com
 */

interface TazapayConfig {
  apiKey: string;
  apiSecret: string;
  baseUrl: string;
}

interface CheckoutRequest {
  customer_details: {
    name: string;
    email: string;
    country: string;
  };
  invoice_currency: string;
  amount: number; // in cents (100 = $1.00)
  transaction_description: string;
  success_url: string;
  cancel_url: string;
  payment_methods?: string[];
  remove_payment_methods?: string[];
  reference_id?: string; // Your internal order ID
}

interface CheckoutResponse {
  status: string;
  message: string;
  data: {
    id: string;
    token: string;
    url: string;
    payment_status: string;
    invoice_currency: string;
    amount: number;
  };
}

interface PaymentStatusResponse {
  status: string;
  data: {
    txn_no: string;
    payment_status: string;
    amount: number;
    invoice_currency: string;
    customer_details: {
      name: string;
      email: string;
      country: string;
    };
  };
}

export class TazapayClient {
  private config: TazapayConfig;
  private authHeader: string;

  constructor(apiKey?: string, apiSecret?: string, baseUrl?: string) {
    this.config = {
      apiKey: apiKey || process.env.TAZAPAY_API_KEY || '',
      apiSecret: apiSecret || process.env.TAZAPAY_API_SECRET || '',
      baseUrl: baseUrl || process.env.TAZAPAY_BASE_URL || 'https://service-sandbox.tazapay.com'
    };

    // Create Basic Auth header (API_Key:API_Secret encoded in base64)
    const credentials = `${this.config.apiKey}:${this.config.apiSecret}`;
    this.authHeader = `Basic ${Buffer.from(credentials).toString('base64')}`;

    console.log('[Tazapay] Initialized with base URL:', this.config.baseUrl);
  }

  /**
   * Create a checkout session
   * Returns a hosted payment URL where customer can complete payment
   */
  async createCheckout(request: CheckoutRequest): Promise<CheckoutResponse> {
    const url = `${this.config.baseUrl}/v3/checkout`;

    console.log('[Tazapay] Creating checkout session:', {
      amount: request.amount,
      currency: request.invoice_currency,
      email: request.customer_details.email
    });

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': this.authHeader,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(request)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Tazapay] Checkout creation failed:', response.status, errorText);
        throw new Error(`Tazapay API error: ${response.status} ${errorText}`);
      }

      const data: CheckoutResponse = await response.json();
      console.log('[Tazapay] Checkout session created:', {
        id: data.data?.id,
        status: data.data?.payment_status,
        url: data.data?.url?.substring(0, 50) + '...'
      });

      return data;
    } catch (error) {
      console.error('[Tazapay] Error creating checkout:', error);
      throw error;
    }
  }

  /**
   * Get payment status by checkout ID
   */
  async getPaymentStatus(checkoutId: string): Promise<PaymentStatusResponse> {
    const url = `${this.config.baseUrl}/v3/checkout/${checkoutId}`;

    console.log('[Tazapay] Fetching payment status for:', checkoutId);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': this.authHeader,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Tazapay] Status fetch failed:', response.status, errorText);
        throw new Error(`Tazapay API error: ${response.status} ${errorText}`);
      }

      const data: PaymentStatusResponse = await response.json();
      console.log('[Tazapay] Payment status:', {
        id: checkoutId,
        status: data.data?.payment_status,
        amount: data.data?.amount
      });

      return data;
    } catch (error) {
      console.error('[Tazapay] Error fetching status:', error);
      throw error;
    }
  }

  /**
   * Verify webhook signature (if Tazapay provides signature verification)
   * For now, this is a placeholder - implement based on Tazapay's webhook security
   */
  verifyWebhookSignature(payload: string, signature: string): boolean {
    // TODO: Implement Tazapay webhook signature verification
    // Check Tazapay docs for their webhook security mechanism
    console.warn('[Tazapay] Webhook signature verification not yet implemented');
    return true;
  }
}

// Export singleton instance
export const tazapayClient = new TazapayClient();
