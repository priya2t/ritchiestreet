// Builds a upi://pay deep link for RitchieStreet Service Network payments.
// Amount comes from the WordPress payment API — never hardcoded here.
export const buildUpiIntentUrl = ({ upiId, payeeName, amount, currency = 'INR', reference = '', note = '' }) => {
  if (!upiId) return '';
  const params = new URLSearchParams();
  params.set('pa', upiId);
  if (payeeName) params.set('pn', payeeName);
  if (amount !== undefined && amount !== null && amount !== '') params.set('am', String(amount));
  params.set('cu', currency);
  if (reference) params.set('tr', reference);
  if (note) params.set('tn', note);
  return `upi://pay?${params.toString()}`;
};

export const copyToClipboard = async (text) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for older browsers / non-secure contexts.
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
};
