import { generatePDF } from 'react-native-html-to-pdf';
import Share from 'react-native-share';

export interface InvoiceData {
  bookingId: string;
  rideId: string;
  paymentId?: string;
  orderId?: string;
  amount: number;
  currency?: string;
  status: string;
  paymentMethod?: string;
  routeLabel: string;
  departureLabel?: string;
  driverName?: string;
  seatCount?: number;
  passengerName?: string;
  passengerPhone?: string;
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const buildInvoiceHtml = (data: InvoiceData): string => {
  const issuedOn = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const safeAmount = Number(data.amount || 0).toFixed(2);
  const safeRoute = escapeHtml(data.routeLabel);
  const safeBookingId = escapeHtml(data.bookingId);
  const safeRideId = escapeHtml(data.rideId);
  const safeStatus = escapeHtml(data.status);
  const safeMethod = escapeHtml(data.paymentMethod || 'Online (Razorpay)');
  const safeDriver = data.driverName ? escapeHtml(data.driverName) : 'Host';
  const safeDate = data.departureLabel ? escapeHtml(data.departureLabel) : '-';
  const safePassenger = data.passengerName
    ? escapeHtml(data.passengerName)
    : 'ZyncRide Traveler';
  const safePhone = data.passengerPhone ? escapeHtml(data.passengerPhone) : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: Helvetica, Arial, sans-serif; color: #1a1c1c; margin: 0; padding: 32px; background: #ffffff; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0058bc; padding-bottom: 16px; margin-bottom: 24px; }
          .brand { font-size: 26px; font-weight: 700; color: #0058bc; }
          .subbrand { font-size: 12px; color: #515f78; margin-top: 4px; }
          .invoice-meta { text-align: right; font-size: 12px; color: #414755; }
          .badge { display: inline-block; background: #d8e2ff; color: #004493; font-weight: 700; padding: 4px 10px; border-radius: 6px; font-size: 11px; margin-top: 6px; }
          .section { margin-bottom: 20px; }
          .section-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px; color: #717786; font-weight: 700; margin-bottom: 8px; }
          .card { background: #f9f9f9; border-radius: 10px; padding: 14px 16px; }
          .row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; border-bottom: 1px solid #eeeeee; }
          .row:last-child { border-bottom: none; }
          .label { color: #515f78; }
          .value { font-weight: 600; color: #1a1c1c; text-align: right; max-width: 65%; }
          .total-box { background: #0058bc; color: #ffffff; border-radius: 10px; padding: 16px; display: flex; justify-content: space-between; align-items: center; margin-top: 20px; }
          .total-label { font-size: 14px; font-weight: 600; }
          .total-value { font-size: 22px; font-weight: 700; }
          .footer { margin-top: 32px; font-size: 11px; color: #717786; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">ZyncRide</div>
            <div class="subbrand">Payment Receipt &amp; Booking Invoice</div>
          </div>
          <div class="invoice-meta">
            <div><strong>Invoice #INV-${safeBookingId}</strong></div>
            <div>Issued: ${escapeHtml(issuedOn)}</div>
            <div class="badge">${safeStatus}</div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Passenger &amp; Journey Details</div>
          <div class="card">
            <div class="row"><span class="label">Passenger</span><span class="value">${safePassenger}${safePhone ? ` (${safePhone})` : ''}</span></div>
            <div class="row"><span class="label">Route</span><span class="value">${safeRoute}</span></div>
            <div class="row"><span class="label">Travel Date</span><span class="value">${safeDate}</span></div>
            <div class="row"><span class="label">Host</span><span class="value">${safeDriver}</span></div>
            <div class="row"><span class="label">Seats Booked</span><span class="value">${data.seatCount || 1}</span></div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Transaction Details</div>
          <div class="card">
            <div class="row"><span class="label">Booking ID</span><span class="value">${safeBookingId}</span></div>
            <div class="row"><span class="label">Ride ID</span><span class="value">${safeRideId}</span></div>
            ${data.paymentId ? `<div class="row"><span class="label">Razorpay Payment ID</span><span class="value">${escapeHtml(data.paymentId)}</span></div>` : ''}
            ${data.orderId ? `<div class="row"><span class="label">Order ID</span><span class="value">${escapeHtml(data.orderId)}</span></div>` : ''}
            <div class="row"><span class="label">Payment Method</span><span class="value">${safeMethod}</span></div>
          </div>
        </div>

        <div class="total-box">
          <span class="total-label">Total Paid (${escapeHtml(data.currency || 'INR')})</span>
          <span class="total-value">₹${safeAmount}</span>
        </div>

        <div class="footer">
          This is a computer-generated invoice from ZyncRide. For payment disputes, please raise a ticket in the app.
        </div>
      </body>
    </html>
  `;
};

export const generateAndShareInvoicePdf = async (
  data: InvoiceData,
): Promise<string> => {
  const html = buildInvoiceHtml(data);
  const safeId = data.bookingId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `ZyncRide_Invoice_${safeId}`;
  const result = await generatePDF({
    html,
    fileName,
    base64: true,
  });

  const fileUrl = result.base64
    ? `data:application/pdf;base64,${result.base64}`
    : result.filePath.startsWith('file://')
      ? result.filePath
      : `file://${result.filePath}`;

  await Share.open({
    title: `ZyncRide Invoice #${data.bookingId}`,
    filename: fileName,
    url: fileUrl,
    type: 'application/pdf',
    useInternalStorage: true,
    failOnCancel: false,
  });

  return result.filePath;
};
