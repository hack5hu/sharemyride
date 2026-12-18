import { generatePDF } from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import { buildInvoiceHtml, generateAndShareInvoicePdf } from '../invoicePdf';

jest.mock('react-native-html-to-pdf', () => ({
  generatePDF: jest.fn(),
}));

jest.mock('react-native-share', () => ({
  __esModule: true,
  default: {
    open: jest.fn(),
  },
}));

describe('invoicePdf', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('builds escaped HTML invoice with ZyncRide logo, journey, and payment details', () => {
    const html = buildInvoiceHtml({
      bookingId: 'bk_101',
      rideId: 'ride_55',
      paymentId: 'pay_99',
      orderId: 'order_88',
      amount: 320,
      status: 'PAID',
      routeLabel: 'Mathura -> Noida',
      departureLabel: 'Fri, 18 Dec',
      driverName: 'Sahil <Host>',
      seatCount: 2,
      passengerName: 'Tarun',
      passengerPhone: '9876543210',
    });

    expect(html).toContain('<svg');
    expect(html).toContain('Zync<span class="wordmark-accent">Ride</span>');
    expect(html).toContain('Invoice #INV-bk_101');
    expect(html).toContain('pay_99');
    expect(html).toContain('order_88');
    expect(html).toContain('Mathura');
    expect(html).toContain('Noida');
    expect(html).toContain('Sahil &lt;Host&gt;');
    expect(html).toContain('₹320.00');
  });

  it('renders refund breakdown and note for partially refunded invoices', () => {
    const html = buildInvoiceHtml({
      bookingId: 'bk_202',
      rideId: 'ride_77',
      paymentId: 'pay_ref',
      amount: 320,
      netAmount: 32,
      refundAmount: 288,
      cancellationFee: 32,
      cancellationFeePercent: 10,
      refundStatus: 'PROCESSED',
      razorpayRefundId: 'rfnd_123',
      status: 'PARTIALLY_REFUNDED',
      statusLabel: 'Partly refunded',
      routeLabel: 'Mathura Railway Station → Bhatta Colony, Noida',
      message: 'Refund of ₹288 processed.',
    });

    expect(html).toContain('Partly refunded');
    expect(html).toContain('-₹288.00');
    expect(html).toContain('Cancellation Fee (10%)');
    expect(html).toContain('rfnd_123');
    expect(html).toContain('₹32.00');
    expect(html).toContain('Refund of ₹288 processed.');
  });

  it('generates PDF and opens native share sheet with file:// URI', async () => {
    (generatePDF as jest.Mock).mockResolvedValueOnce({
      filePath: '/tmp/ZyncRide_Invoice_bk_101.pdf',
    });
    (Share.open as jest.Mock).mockResolvedValueOnce({ success: true });

    const filePath = await generateAndShareInvoicePdf({
      bookingId: 'bk_101',
      rideId: 'ride_55',
      amount: 320,
      status: 'PAID',
      routeLabel: 'Mathura -> Noida',
    });

    expect(filePath).toBe('/tmp/ZyncRide_Invoice_bk_101.pdf');
    expect(generatePDF).toHaveBeenCalledWith(
      expect.objectContaining({
        fileName: 'ZyncRide_Invoice_bk_101',
        base64: true,
      }),
    );
    expect(Share.open).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'file:///tmp/ZyncRide_Invoice_bk_101.pdf',
        type: 'application/pdf',
        useInternalStorage: true,
      }),
    );
  });
});
