export const INVOICE_CSS = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; color: #111318; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .top-accent { height: 7px; background: linear-gradient(90deg, #004493 0%, #0058bc 45%, #0070eb 78%, #38bdf8 100%); }
  .page { padding: 34px 38px 30px; }
  .header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 20px; border-bottom: 1px solid #e5e7eb; margin-bottom: 22px; }
  .brand-row { display: flex; align-items: center; gap: 11px; }
  .wordmark { font-size: 27px; font-weight: 800; letter-spacing: -0.6px; line-height: 1; color: #111318; }
  .wordmark-accent { color: #0058bc; }
  .tagline { font-size: 11px; color: #64748b; margin-top: 5px; letter-spacing: 0.3px; }
  .invoice-meta { text-align: right; max-width: 52%; }
  .kicker { font-size: 10px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #0058bc; }
  .inv-num { font-size: 13px; font-weight: 700; color: #111318; margin-top: 4px; word-break: break-all; }
  .inv-date { font-size: 11px; color: #64748b; margin-top: 3px; }
  .status-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px; font-size: 10.5px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; margin-top: 8px; }
  .status-dot { width: 6px; height: 6px; border-radius: 999px; display: inline-block; }
  .hero { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #0b1930 0%, #003e87 58%, #0058bc 100%); color: #fff; border-radius: 14px; padding: 20px 24px; margin-bottom: 20px; }
  .hero-label { font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; color: #bfdbfe; font-weight: 700; }
  .hero-amount { font-size: 30px; font-weight: 800; letter-spacing: -0.5px; margin-top: 4px; line-height: 1.1; }
  .hero-chips { display: flex; gap: 8px; margin-top: 10px; }
  .hero-chip { background: rgba(255,255,255,0.14); color: #e0f2fe; font-size: 10.5px; font-weight: 600; padding: 3px 10px; border-radius: 999px; }
  .hero-side { text-align: right; background: rgba(255,255,255,0.1); border-radius: 10px; padding: 11px 16px; min-width: 170px; }
  .hero-side-row { display: flex; justify-content: space-between; gap: 18px; font-size: 11.5px; color: #e2e8f0; padding: 2px 0; }
  .hero-side-strong { font-weight: 700; color: #fff; }
  .section { margin-bottom: 18px; }
  .section-title { font-size: 10px; font-weight: 700; letter-spacing: 1.1px; text-transform: uppercase; color: #64748b; margin-bottom: 8px; }
  .card { background: #f8fafc; border: 1px solid #e8edf3; border-radius: 12px; padding: 15px 18px; }
  .route-row { display: flex; gap: 12px; align-items: stretch; }
  .route-track { display: flex; flex-direction: column; align-items: center; padding-top: 4px; width: 14px; }
  .dot-origin { width: 10px; height: 10px; border-radius: 999px; background: #0058bc; }
  .route-line { width: 2px; flex: 1; min-height: 22px; background: #cbd5e1; margin: 4px 0; }
  .dot-dest { width: 10px; height: 10px; border-radius: 999px; background: #111318; border: 2px solid #cbd5e1; }
  .route-stops { flex: 1; }
  .stop-block { margin-bottom: 12px; }
  .stop-block:last-child { margin-bottom: 0; }
  .stop-kicker { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.7px; color: #64748b; font-weight: 700; }
  .stop-name { font-size: 13.5px; font-weight: 700; color: #111318; margin-top: 2px; }
  .meta-strip { display: flex; gap: 12px; margin-top: 14px; padding-top: 12px; border-top: 1px dashed #d5dde7; }
  .meta-col { flex: 1; }
  .meta-label { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.6px; color: #64748b; font-weight: 600; }
  .meta-val { font-size: 12px; font-weight: 700; color: #111318; margin-top: 2px; }
  .meta-sub { font-size: 10.5px; color: #64748b; margin-top: 1px; }
  .table { width: 100%; border-collapse: collapse; }
  .table th { text-align: left; font-size: 10px; text-transform: uppercase; letter-spacing: 0.7px; color: #64748b; padding: 0 0 8px; border-bottom: 1px solid #e2e8f0; }
  .table th.num, .table td.num { text-align: right; }
  .table td { padding: 9px 0; font-size: 12.5px; color: #1e293b; border-bottom: 1px solid #edf2f7; }
  .table tr.last td { border-bottom: none; }
  .item-sub { font-size: 10.5px; color: #64748b; margin-top: 2px; }
  .credit { color: #047857; font-weight: 700; }
  .total-row td { border-top: 2px solid #0058bc; border-bottom: none; padding-top: 11px; font-size: 14.5px; font-weight: 800; color: #0f172a; }
  .callout { background: #eff6ff; border-left: 3px solid #0058bc; border-radius: 8px; padding: 11px 14px; font-size: 11.5px; color: #1e3a5f; line-height: 1.45; margin-bottom: 18px; }
  .callout-refund { background: #ecfdf5; border-left-color: #059669; color: #065f46; }
  .ref-grid { display: flex; flex-wrap: wrap; gap: 10px 18px; }
  .ref-item { width: 47%; }
  .ref-val { font-family: 'Menlo', 'Courier New', monospace; font-size: 10.5px; font-weight: 600; color: #1e293b; margin-top: 2px; word-break: break-all; }
  .footer { margin-top: 22px; padding-top: 14px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 10px; color: #64748b; line-height: 1.45; }
  .footer-brand { display: flex; align-items: center; gap: 6px; font-weight: 700; color: #111318; white-space: nowrap; }
`;
