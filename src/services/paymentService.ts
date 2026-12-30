/**
 * PHASE 1 PAYMENT SERVICE PLACEHOLDER (CASHFREE)
 * ----------------------------------------------
 * Future Phase 2 Integration:
 * - Backend creates Cashfree order via Cashfree PG API using server-side secret keys.
 * - Frontend receives payment_session_id and opens Cashfree Checkout SDK.
 * - Webhook verifies signature server-side before unlocking Google Drive download links.
 *
 * IMPORTANT: Never request or store card numbers, CVV, UPI PINs, or banking credentials.
 */

export interface CashfreeDemoSessionRequest {
  amountINR: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface CashfreeDemoSessionResponse {
  mode: 'DEMO_SIMULATION';
  provider: 'Cashfree (Planned Phase 2)';
  sessionReference: string;
  status: 'SIMULATED_CONFIRMATION';
}

export const paymentService = {
  getProviderInfo() {
    return {
      name: 'Cashfree Payments',
      status: 'Not Connected (Phase 1 Demo Mode)',
      supportedMethodsInPhase2: ['UPI', 'RuPay / Visa / Mastercard', 'NetBanking', 'Wallets'],
      currency: 'INR',
    };
  },

  async simulateDemoCheckout(req: CashfreeDemoSessionRequest): Promise<CashfreeDemoSessionResponse> {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      mode: 'DEMO_SIMULATION',
      provider: 'Cashfree (Planned Phase 2)',
      sessionReference: `CF_DEMO_${Date.now()}_${Math.round(req.amountINR)}`,
      status: 'SIMULATED_CONFIRMATION',
    };
  },
};
