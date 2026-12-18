export interface StatusTone {
  bg: string;
  text: string;
  dot: string;
}

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const formatCurrency = (amount: number): string =>
  `₹${Number(amount || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const formatTimestamp = (value?: string): string => {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return escapeHtml(value);

  return escapeHtml(
    parsed.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  );
};

export const getStatusTone = (status: string): StatusTone => {
  const normalized = status.toUpperCase();
  if (normalized.includes('PARTIAL')) {
    return { bg: '#fef3c7', text: '#92400e', dot: '#d97706' };
  }
  if (normalized.includes('REFUND')) {
    return { bg: '#e0f2fe', text: '#075985', dot: '#0284c7' };
  }
  if (normalized.includes('FAIL') || normalized.includes('CANCEL')) {
    return { bg: '#fee2e2', text: '#991b1b', dot: '#dc2626' };
  }
  if (normalized.includes('PENDING')) {
    return { bg: '#fef9c3', text: '#854d0e', dot: '#ca8a04' };
  }

  return { bg: '#dcfce7', text: '#166534', dot: '#16a34a' };
};

export const splitRoute = (routeLabel: string): [string, string] => {
  const sep = routeLabel.includes('→') ? '→' : '->';
  const parts = routeLabel.split(sep).map(part => part.trim());
  if (parts.length >= 2) {
    return [parts[0], parts.slice(1).join(` ${sep} `)];
  }

  return [routeLabel.trim(), ''];
};

export const ZYNCRIDE_LOGO_MARK_SVG = `
  <svg width="36" height="36" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="100" height="100" rx="24" fill="#eef4ff" />
    <path d="M26 28H74L26 72H74" fill="none" stroke="#0058bc" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="74" cy="28" r="6.5" fill="#111318" />
    <circle cx="26" cy="72" r="6.5" fill="#111318" />
  </svg>
`;

export const ZYNCRIDE_MINI_MARK_SVG = `
  <svg width="16" height="16" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 24H76L24 76H76" fill="none" stroke="#0058bc" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="76" cy="24" r="7" fill="#111318" />
    <circle cx="24" cy="76" r="7" fill="#111318" />
  </svg>
`;
