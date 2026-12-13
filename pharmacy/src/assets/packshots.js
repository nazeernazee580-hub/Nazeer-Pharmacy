// Generates consistent, pharma-grade SVG packshot data URIs for every dosage form
// and category color palette, plus a graceful fallback icon generator.

const CATEGORY_COLORS = {
  'Pain Relief': { primary: '#0D9488', light: '#CCFBF1', accent: '#14B8A6' },
  'Fever & Cold': { primary: '#2563EB', light: '#DBEAFE', accent: '#3B82F6' },
  Diabetes: { primary: '#059669', light: '#D1FAE5', accent: '#10B981' },
  'Heart & BP': { primary: '#DC2626', light: '#FEE2E2', accent: '#EF4444' },
  Antibiotics: { primary: '#7C3AED', light: '#EDE9FE', accent: '#8B5CF6' },
  Vitamins: { primary: '#D97706', light: '#FEF3C7', accent: '#F59E0B' },
  Digestive: { primary: '#0284C7', light: '#E0F2FE', accent: '#0EA5E9' },
  'Skin Care': { primary: '#DB2777', light: '#FCE7F3', accent: '#EC4899' },
  Respiratory: { primary: '#0891B2', light: '#CFFAFE', accent: '#06B6D4' },
  "Women's Health": { primary: '#E11D48', light: '#FFE4E6', accent: '#F43F5E' },
  'Baby Care': { primary: '#EA580C', light: '#FFEDD5', accent: '#F97316' },
  'Mental Wellness': { primary: '#4F46E5', light: '#E0E7FF', accent: '#6366F1' },
  'Eye & Ear': { primary: '#0F766E', light: '#CCFBF1', accent: '#14B8A6' },
  Thyroid: { primary: '#9333EA', light: '#F3E8FF', accent: '#A855F7' },
  'First Aid': { primary: '#16A34A', light: '#DCFCE7', accent: '#22C55E' },
};

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getFormArtwork(form, c) {
  const f = (form || 'Tablet').toLowerCase();

  if (f.includes('tablet')) {
    return `
      <!-- Blister pack -->
      <rect x="64" y="42" width="112" height="148" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="72" y="50" width="96" height="132" rx="9" fill="#E2E8F0" opacity="0.6"/>
      ${[0, 1, 2].map((row) =>
        [0, 1].map((col) => {
          const cx = 96 + col * 48;
          const cy = 76 + row * 40;
          return `
            <circle cx="${cx}" cy="${cy}" r="14" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
            <circle cx="${cx}" cy="${cy}" r="10.5" fill="${c.light}" stroke="${c.primary}" stroke-width="1.5"/>
            <line x1="${cx - 7}" y1="${cy}" x2="${cx + 7}" y2="${cy}" stroke="${c.primary}" stroke-width="1.2" opacity="0.7"/>
          `;
        }).join('')
      ).join('')}
      <!-- Strip accent band -->
      <rect x="64" y="164" width="112" height="26" rx="0" fill="${c.primary}"/>
      <rect x="64" y="176" width="112" height="14" rx="10" fill="${c.primary}"/>
    `;
  }

  if (f.includes('capsule')) {
    return `
      <!-- Capsule Bottle + 2 floating capsules -->
      <rect x="82" y="56" width="76" height="122" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="92" y="38" width="56" height="20" rx="5" fill="${c.primary}"/>
      <rect x="88" y="34" width="64" height="8" rx="3" fill="${c.accent}"/>
      <rect x="82" y="86" width="76" height="58" fill="${c.light}"/>
      <rect x="82" y="86" width="76" height="10" fill="${c.primary}"/>
      <!-- Two-tone capsules -->
      <g transform="translate(54,154) rotate(-25)">
        <rect x="0" y="0" width="34" height="14" rx="7" fill="${c.primary}"/>
        <rect x="17" y="0" width="17" height="14" rx="7" fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.5"/>
      </g>
      <g transform="translate(154,148) rotate(22)">
        <rect x="0" y="0" width="34" height="14" rx="7" fill="${c.accent}"/>
        <rect x="17" y="0" width="17" height="14" rx="7" fill="#FFFFFF" stroke="${c.accent}" stroke-width="1.5"/>
      </g>
    `;
  }

  if (f.includes('syrup') || f.includes('suspension') || f.includes('solution')) {
    return `
      <!-- Amber/Glass Syrup Bottle + Measuring Cup -->
      <rect x="98" y="34" width="36" height="16" rx="4" fill="#0F172A"/>
      <rect x="103" y="48" width="26" height="16" fill="#B45309"/>
      <path d="M84 78 Q84 62 103 62 L129 62 Q148 62 148 78 L148 172 Q148 182 138 182 L94 182 Q84 182 84 172 Z" fill="#92400E" opacity="0.88" stroke="#78350F" stroke-width="2"/>
      <rect x="84" y="92" width="64" height="62" fill="#FFFFFF"/>
      <rect x="84" y="92" width="64" height="14" fill="${c.primary}"/>
      <rect x="84" y="144" width="64" height="10" fill="${c.light}"/>
      <!-- Measuring cap -->
      <path d="M158 152 L182 152 L178 182 L162 182 Z" fill="${c.light}" stroke="${c.primary}" stroke-width="1.8" opacity="0.9"/>
      <line x1="163" y1="163" x2="177" y2="163" stroke="${c.primary}" stroke-width="1.2"/>
      <line x1="164" y1="172" x2="176" y2="172" stroke="${c.primary}" stroke-width="1.2"/>
    `;
  }

  if (f.includes('inhaler')) {
    return `
      <!-- Metered Dose Inhaler (MDI) -->
      <rect x="102" y="38" width="32" height="58" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
      <rect x="107" y="32" width="22" height="10" rx="3" fill="${c.primary}"/>
      <path d="M94 74 L142 74 L142 142 Q142 162 122 166 L80 174 L74 146 L94 142 Z" fill="${c.primary}" stroke="#0F172A" stroke-width="1.5" opacity="0.92"/>
      <rect x="70" y="148" width="16" height="28" rx="4" fill="#FFFFFF" stroke="${c.primary}" stroke-width="2"/>
      <rect x="102" y="92" width="32" height="44" rx="5" fill="#FFFFFF"/>
      <circle cx="118" cy="114" r="9" fill="${c.light}" stroke="${c.primary}" stroke-width="1.5"/>
    `;
  }

  if (f.includes('ointment') || f.includes('cream') || f.includes('gel')) {
    return `
      <!-- Pharma Tube -->
      <polygon points="72,60 168,60 156,158 84,158" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="70" y="48" width="100" height="14" rx="3" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
      <polygon points="82,82 158,82 153,134 87,134" fill="${c.light}"/>
      <rect x="82" y="82" width="76" height="12" fill="${c.primary}"/>
      <rect x="104" y="158" width="32" height="22" rx="4" fill="${c.primary}"/>
      <rect x="110" y="176" width="20" height="8" rx="2" fill="#0F172A"/>
    `;
  }

  if (f.includes('injection') || f.includes('vial')) {
    return `
      <!-- Sterile Vial + Syringe -->
      <rect x="76" y="72" width="54" height="104" rx="10" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>
      <rect x="86" y="54" width="34" height="20" rx="3" fill="#CBD5E1"/>
      <rect x="84" y="44" width="38" height="12" rx="4" fill="${c.primary}"/>
      <rect x="76" y="96" width="54" height="52" fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.5"/>
      <rect x="76" y="96" width="54" height="12" fill="${c.primary}"/>
      <!-- Syringe -->
      <rect x="150" y="64" width="18" height="82" rx="3" fill="#FFFFFF" stroke="#64748B" stroke-width="1.8"/>
      <rect x="154" y="92" width="10" height="52" fill="${c.light}"/>
      <line x1="159" y1="38" x2="159" y2="64" stroke="#64748B" stroke-width="2"/>
      <rect x="156" y="146" width="6" height="26" fill="#94A3B8"/>
      <rect x="148" y="170" width="22" height="6" rx="2" fill="${c.primary}"/>
    `;
  }

  if (f.includes('drops') || f.includes('spray')) {
    return `
      <!-- Dropper / Nasal Spray Bottle -->
      <polygon points="114,34 126,34 132,68 108,68" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8"/>
      <rect x="102" y="66" width="36" height="14" rx="4" fill="${c.primary}"/>
      <rect x="88" y="80" width="64" height="98" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="88" y="102" width="64" height="54" fill="${c.light}"/>
      <rect x="88" y="102" width="64" height="11" fill="${c.primary}"/>
      <path d="M164 68 C164 68 176 84 176 92 A12 12 0 1 1 152 92 C152 84 164 68 164 68 Z" fill="${c.accent}" opacity="0.85"/>
    `;
  }

  // Powder / Sachet / Device / First Aid Box
  return `
    <rect x="58" y="54" width="124" height="124" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
    <rect x="58" y="54" width="124" height="32" rx="14" fill="${c.primary}"/>
    <rect x="58" y="72" width="124" height="14" fill="${c.primary}"/>
    <rect x="76" y="102" width="88" height="54" rx="10" fill="${c.light}"/>
    <path d="M114 114 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10 z" fill="${c.primary}"/>
  `;
}

export function generateMedicineImage(med) {
  const c = CATEGORY_COLORS[med.category] || CATEGORY_COLORS['Pain Relief'];
  const shortName = esc((med.name || 'Medicine').slice(0, 18));
  const strength = esc((med.strength || '').slice(0, 14));
  const formLabel = esc((med.form || 'Pack').toUpperCase());

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" width="240" height="220">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.light}" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#F8FAFC"/>
      </linearGradient>
    </defs>
    <rect width="240" height="220" rx="20" fill="url(#bg)"/>
    <circle cx="204" cy="36" r="28" fill="${c.primary}" opacity="0.08"/>
    <circle cx="34" cy="188" r="24" fill="${c.accent}" opacity="0.08"/>
    ${getFormArtwork(med.form, c)}
    <rect x="14" y="14" width="76" height="20" rx="10" fill="#FFFFFF" stroke="${c.primary}" stroke-opacity="0.35"/>
    <text x="52" y="27.5" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="9" font-weight="700" fill="${c.primary}">${formLabel}</text>
    <rect x="16" y="190" width="208" height="22" rx="8" fill="#0F172A" opacity="0.86"/>
    <text x="120" y="204.5" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="10" font-weight="600" fill="#FFFFFF">${shortName}${strength ? ' · ' + strength : ''}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function getFallbackPackshot(form = 'Tablet') {
  const c = { primary: '#10B981', light: '#ECFDF5', accent: '#0D9488' };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220" width="240" height="220">
    <rect width="240" height="220" rx="20" fill="#ECFDF5"/>
    ${getFormArtwork(form, c)}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
