import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, ArrowLeft, CreditCard, Globe, Shield, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function PaymentFormV2() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Get payment data from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const orderRef = urlParams.get('orderRef') || urlParams.get('applicationNumber') || '';
  const amount = parseFloat(urlParams.get('amount') || '0');
  const paymentType = urlParams.get('type') || 'insurance'; // visa or insurance
  const customerName = urlParams.get('customerName') || '';
  const customerEmail = urlParams.get('customerEmail') || '';
  const customerCountry = urlParams.get('customerCountry') || 'US';

  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!orderRef || !amount || amount <= 0) {
      console.error('[Payment FormV2] Invalid params:', { orderRef, amount, paymentType });
      toast({
        title: "Invalid Payment Link",
        description: "Missing payment information. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => setLocation(paymentType === 'visa' ? "/" : "/insurance"), 3000);
    } else {
      console.log('[Payment FormV2] Valid params loaded:', { orderRef, amount, paymentType, customerName });
    }
  }, [orderRef, amount, paymentType, customerName, setLocation, toast]);

  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      console.log('[Tazapay] Creating checkout session:', {
        orderRef,
        amount,
        customerEmail,
        paymentType
      });

      // Create Tazapay checkout session
      const response = await fetch("/api/tazapay/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderRef: orderRef,
          amount: Math.round(amount * 100), // Convert to cents
          currency: 'USD',
          customerName: customerName,
          customerEmail: customerEmail,
          customerCountry: customerCountry,
          description: `${paymentType === 'visa' ? 'Turkey E-Visa Application' : 'Travel Insurance'} - ${orderRef}`,
          paymentType: paymentType
        }),
      });

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('[Tazapay] Non-JSON response:', text.substring(0, 200));
        throw new Error('Server returned non-JSON response');
      }

      const data = await response.json();
      console.log('[Tazapay] Checkout response:', data);

      if (data.status === "success" && data.data?.checkoutUrl) {
        toast({
          title: "Redirecting to Payment...",
          description: "Please wait while we redirect you to secure payment page",
        });
        
        // Redirect to Tazapay hosted checkout
        setTimeout(() => {
          window.location.href = data.data.checkoutUrl;
        }, 1000);
      } else {
        toast({
          title: "Payment Error",
          description: data.message || "Failed to create payment session",
          variant: "destructive",
        });
        setIsProcessing(false);
      }
    } catch (error: any) {
      console.error('[Tazapay] Payment error:', error);
      toast({
        title: "Payment Error",
        description: error.message || "An error occurred during payment",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const currentDate = new Date().toLocaleDateString('en-US', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6 hover:bg-white/80"
          onClick={() => setLocation(paymentType === 'visa' ? "/" : "/insurance")}
          data-testid="button-back"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Payment Summary */}
          <div className="md:col-span-1 space-y-4">
            <Card className="shadow-lg border-blue-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Payment Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Order Reference:</span>
                    <span className="font-medium text-gray-900">{orderRef}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-900 capitalize">{paymentType}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium text-gray-900">{currentDate}</span>
                  </div>

                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">Total Amount:</span>
                      <span className="text-2xl font-bold text-blue-600">${amount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Badges */}
            <Card className="shadow-md border-green-100 bg-green-50/30">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Lock className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">SSL Encrypted</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">PCI Compliant</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Action */}
          <div className="md:col-span-2">
            <Card className="shadow-xl border-blue-200">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Secure Payment Gateway
                  </h2>
                  <p className="text-gray-600">
                    You'll be redirected to our secure payment partner to complete your payment
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Payment Methods Info */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Globe className="h-5 w-5 text-blue-600" />
                      Accepted Payment Methods
                    </h3>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                      <li className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Credit Cards
                      </li>
                      <li className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Debit Cards
                      </li>
                      <li className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Bank Transfer
                      </li>
                      <li className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Digital Wallets
                      </li>
                    </ul>
                  </div>

                  {/* Payment Button */}
                  <Button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
                    data-testid="button-proceed-payment"
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                        Redirecting to Payment...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-5 w-5" />
                        Proceed to Secure Payment
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    By clicking "Proceed", you will be redirected to Tazapay's secure payment page
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
