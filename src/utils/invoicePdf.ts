import { generatePDF } from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import {
  ZYNCRIDE_LOGO_MARK_SVG,
  ZYNCRIDE_MINI_MARK_SVG,
  escapeHtml,
  formatCurrency,
  formatTimestamp,
  getStatusTone,
  splitRoute,
} from './invoiceAssets';
import { INVOICE_CSS } from './invoiceCss';

export interface InvoiceData {
  bookingId: string;
  rideId: string;
  paymentId?: string;
  orderId?: string;
  amount: number;
  currency?: string;
  status: string;
  statusLabel?: string;
  paymentMethod?: string;
  paidAt?: string;
  routeLabel: string;
  departureLabel?: string;
  driverName?: string;
  seatCount?: number;
  passengerName?: string;
  passengerPhone?: string;
  netAmount?: number;
  refundAmount?: number;
  cancellationFee?: number;
  cancellationFeePercent?: number;
  refundStatus?: string;
  razorpayRefundId?: string;
  refundedAt?: string;
  message?: string;
}

const refItem = (label: string, value?: string): string =>
  value
    ? `<div class="ref-item"><div class="meta-label">${label}</div><div class="ref-val">${escapeHtml(value)}</div></div>`
    : '';

const buildRefundSection = (
  data: InvoiceData,
  gross: number,
  refundAmt: number,
  netCharged: number,
): { heroSide: string; rows: string } => ({
  heroSide: `<div class="hero-side">
    <div class="hero-side-row"><span>Original Fare</span><span>${formatCurrency(gross)}</span></div>
    <div class="hero-side-row"><span>Refunded</span><span class="hero-side-strong">-${formatCurrency(refundAmt)}</span></div>
    <div class="hero-side-row"><span>Net Kept</span><span class="hero-side-strong">${formatCurrency(netCharged)}</span></div>
  </div>`,
  rows: `<tr>
    <td>Refund (${escapeHtml(data.refundStatus || 'PROCESSED')})${data.refundedAt ? `<div class="item-sub">${formatTimestamp(data.refundedAt)}</div>` : ''}</td>
    <td class="num credit">-${formatCurrency(refundAmt)}</td>
  </tr>${
    data.cancellationFee && data.cancellationFee > 0
      ? `<tr><td>Cancellation Fee${data.cancellationFeePercent !== undefined ? ` (${data.cancellationFeePercent}%)` : ''}</td><td class="num">${formatCurrency(data.cancellationFee)}</td></tr>`
      : ''
  }`,
});

export const buildInvoiceHtml = (data: InvoiceData): string => {
  const issuedOn = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const seats = Math.max(1, data.seatCount || 1);
  const seatWord = seats === 1 ? 'seat' : 'seats';
  const gross = Number(data.amount || 0);
  const hasRefund = data.refundAmount !== undefined && data.refundAmount > 0;
  const refundAmt = hasRefund ? Number(data.refundAmount) : 0;
  const netCharged =
    data.netAmount !== undefined
      ? Number(data.netAmount)
      : Math.max(0, gross - refundAmt);
  const [origin, dest] = splitRoute(data.routeLabel);
  const tone = getStatusTone(data.statusLabel || data.status);
  const currency = escapeHtml(data.currency || 'INR');
  const refundParts = hasRefund
    ? buildRefundSection(data, gross, refundAmt, netCharged)
    : { heroSide: '', rows: '' };
  const refs = [
    refItem('Booking ID', data.bookingId),
    refItem('Ride ID', data.rideId),
    refItem('Razorpay Payment ID', data.paymentId),
    refItem('Order ID', data.orderId),
    refItem('Refund ID', data.razorpayRefundId),
    data.paidAt
      ? `<div class="ref-item"><div class="meta-label">Paid On</div><div class="ref-val">${formatTimestamp(data.paidAt)}</div></div>`
      : '',
  ]
    .filter(Boolean)
    .join('');

  return `<!DOCTYPE html>
<html>
  <head><meta charset="utf-8" /><style>${INVOICE_CSS}</style></head>
  <body>
    <div class="top-accent"></div>
    <div class="page">
      <div class="header">
        <div>
          <div class="brand-row">${ZYNCRIDE_LOGO_MARK_SVG}<div class="wordmark">Zync<span class="wordmark-accent">Ride</span></div></div>
          <div class="tagline">Shared Journeys · Smart Mobility · Payment Receipt</div>
        </div>
        <div class="invoice-meta">
          <div class="kicker">Payment Invoice</div>
          <div class="inv-num">Invoice #INV-${escapeHtml(data.bookingId)}</div>
          <div class="inv-date">Issued on ${escapeHtml(issuedOn)}</div>
          <div class="status-pill" style="background:${tone.bg};color:${tone.text};"><span class="status-dot" style="background:${tone.dot};"></span>${escapeHtml(data.statusLabel || data.status)}</div>
        </div>
      </div>
      <div class="hero">
        <div>
          <div class="hero-label">${hasRefund ? 'Net Amount Retained' : 'Total Amount Paid'}</div>
          <div class="hero-amount">${formatCurrency(hasRefund ? netCharged : gross)}</div>
          <div class="hero-chips">
            <span class="hero-chip">${currency}</span>
            <span class="hero-chip">${seats} ${seatWord}</span>
            <span class="hero-chip">${escapeHtml(data.paymentMethod || 'Online (Razorpay)')}</span>
          </div>
        </div>
        ${refundParts.heroSide}
      </div>
      <div class="section">
        <div class="section-title">Journey Summary</div>
        <div class="card">
          <div class="route-row">
            <div class="route-track"><span class="dot-origin"></span>${dest ? '<span class="route-line"></span><span class="dot-dest"></span>' : ''}</div>
            <div class="route-stops">
              <div class="stop-block"><div class="stop-kicker">Pickup</div><div class="stop-name">${escapeHtml(origin)}</div></div>
              ${dest ? `<div class="stop-block"><div class="stop-kicker">Drop-off</div><div class="stop-name">${escapeHtml(dest)}</div></div>` : ''}
            </div>
          </div>
          <div class="meta-strip">
            <div class="meta-col"><div class="meta-label">Passenger</div><div class="meta-val">${escapeHtml(data.passengerName || 'ZyncRide Traveler')}</div>${data.passengerPhone ? `<div class="meta-sub">${escapeHtml(data.passengerPhone)}</div>` : ''}</div>
            <div class="meta-col"><div class="meta-label">Host</div><div class="meta-val">${escapeHtml(data.driverName || 'ZyncRide Host')}</div></div>
            <div class="meta-col"><div class="meta-label">Travel Date</div><div class="meta-val">${data.departureLabel ? escapeHtml(data.departureLabel) : '-'}</div></div>
          </div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Fare Breakdown</div>
        <div class="card">
          <table class="table">
            <thead><tr><th>Description</th><th class="num">Amount (${currency})</th></tr></thead>
            <tbody>
              <tr class="${hasRefund ? '' : 'last'}"><td>Shared Ride Fare (${seats} ${seatWord})<div class="item-sub">${formatCurrency(gross / seats)} per seat</div></td><td class="num">${formatCurrency(gross)}</td></tr>
              ${refundParts.rows}
              <tr class="total-row"><td>${hasRefund ? 'Net Amount Charged' : `Total Paid (${currency})`}</td><td class="num">${formatCurrency(hasRefund ? netCharged : gross)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      ${data.message ? `<div class="callout ${hasRefund ? 'callout-refund' : ''}">${escapeHtml(data.message)}</div>` : ''}
      <div class="section">
        <div class="section-title">Transaction References</div>
        <div class="card"><div class="ref-grid">${refs}</div></div>
      </div>
      <div class="footer">
        <div>Computer-generated receipt by ZyncRide · No signature required.<br />For payment disputes, open ZyncRide → Profile → Payment History → Dispute.</div>
        <div class="footer-brand">${ZYNCRIDE_MINI_MARK_SVG}<span>Zync<span class="wordmark-accent">Ride</span></span></div>
      </div>
    </div>
  </body>
</html>`;
};

export const generateAndShareInvoicePdf = async (
  data: InvoiceData,
): Promise<string> => {
  const html = buildInvoiceHtml(data);
  const safeId = data.bookingId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const fileName = `ZyncRide_Invoice_${safeId}`;
  const result = await generatePDF({ html, fileName, base64: true });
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
