import { PaymentMethod, PaymentStatus } from '@/types/mealpulse';

export interface PaymentRequest {
  orderId: string;
  amount: number;
  method: PaymentMethod;
}

export interface PaymentResult {
  success: boolean;
  transactionRef: string;
  paymentStatus: PaymentStatus;
  message: string;
}

export class PaymentGatewayService {
  static async processPayment(req: PaymentRequest): Promise<PaymentResult> {
    // Simulate gateway delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Handle counter cash option
    if (req.method === 'COUNTER_CASH' || req.method === 'COUNTER_UPI') {
      return {
        success: true,
        transactionRef: `PAY-COUNTER-${Date.now().toString().slice(-6)}`,
        paymentStatus: 'CASH_ON_PICKUP',
        message: 'Order confirmed for Cash/UPI Payment at Pickup Counter.',
      };
    }

    // Simulate online payment success (98% rate, fallback capable)
    const transactionRef = `PAY-UPI-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      success: true,
      transactionRef,
      paymentStatus: 'PAID',
      message: 'Online payment processed successfully via Campus Gateway.',
    };
  }
}
