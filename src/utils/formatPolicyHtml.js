/**
 * Convert plain-text policy content from the API into readable HTML.
 * Handles numbered headings, bullet lists, meta lines, and paragraphs.
 */
export function formatPolicyHtml(raw) {
  if (!raw || typeof raw !== 'string') return '';

  const trimmed = raw.trim();
  if (!trimmed) return '';

  // Already HTML from CMS — lightly normalize and return
  if (/<\/?(p|h[1-6]|ul|ol|li|div|br)\b/i.test(trimmed)) {
    return trimmed;
  }

  const lines = trimmed.split(/\r?\n/);
  const meta = [];
  const blocks = [];
  let listItems = [];
  let paragraph = [];

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push(
      `<ul>${listItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    );
    listItems = [];
  };

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const text = paragraph.join(' ').trim();
    if (text) blocks.push(`<p>${escapeHtml(text)}</p>`);
    paragraph = [];
  };

  const isMeta = (line) =>
    /^(effective date|last updated|applicable to)\s*:/i.test(line);

  const isMajorHeading = (line) => /^\d+\.\s+\S/.test(line) && !/^\d+\.\d+/.test(line);

  const isSubHeading = (line) => /^\d+\.\d+\.?\s+\S/.test(line);

  const isTitleHeading = (line, next) => {
    if (!line || line.length > 72) return false;
    if (/[.!?]$/.test(line)) return false;
    if (/^(eligibility|refund process|time frame|conditions|refund method)/i.test(line)) return true;
    if (/^[A-Z][A-Za-z0-9 &/'()-]{2,70}$/.test(line) && next && next.length > line.length + 10) {
      return true;
    }
    return false;
  };

  const isBullet = (line) => /^[-•●]\s+/.test(line);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    const next = (lines[i + 1] || '').trim();

    if (!line) {
      flushList();
      flushParagraph();
      continue;
    }

    if (isMeta(line) && blocks.length === 0 && listItems.length === 0) {
      flushParagraph();
      const [, label, value] = line.match(/^([^:]+):\s*(.*)$/) || [];
      if (label) meta.push({ label: label.trim(), value: (value || '').trim() });
      continue;
    }

    if (isBullet(line)) {
      flushParagraph();
      listItems.push(line.replace(/^[-•●]\s+/, ''));
      continue;
    }

    if (isMajorHeading(line) || isSubHeading(line) || isTitleHeading(line, next)) {
      flushList();
      flushParagraph();
      const tag = isSubHeading(line) ? 'h3' : 'h2';
      blocks.push(`<${tag}>${escapeHtml(line)}</${tag}>`);
      continue;
    }

    // Skip redundant page-title lines that duplicate the hero
    if (
      blocks.length === 0 &&
      /^(refund[- ]?policy|terms\s*&?\s*conditions|privacy\s*policy)/i.test(line) &&
      line.length < 40
    ) {
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushList();
  flushParagraph();

  const metaHtml =
    meta.length > 0
      ? `<div class="policy-meta">${meta
          .map(
            (m) =>
              `<div class="policy-meta-item"><span>${escapeHtml(m.label)}</span><strong>${escapeHtml(m.value)}</strong></div>`
          )
          .join('')}</div>`
      : '';

  return `${metaHtml}${blocks.join('')}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
