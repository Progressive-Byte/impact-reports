const MAX_PARTS = 5;

const labelOf = (item) => (item.name || item.label || '').trim();

const toBreakdown = (parts, total) => {
  if (parts.length < 2 || parts.length > MAX_PARTS) return null;
  return [...parts]
    .sort((a, b) => b.value - a.value)
    .map((part) => ({ ...part, share: part.value / total }));
};

/**
 * Parts of a whole for the ring chart, or null when the report has no honest
 * breakdown. Uses deliverables only if they add up exactly to Lives Impacted,
 * otherwise demographics only if their percentages add up to 100.
 */
export const getImpactBreakdown = (report, isHidden) => {
  const total = report.livesImpacted || 0;

  if (total > 0 && !isHidden('livesImpacted') && !isHidden('deliverables')) {
    // A deliverable equal to the total is the total itself, not a part of it.
    const parts = (report.deliverables || [])
      .filter((d) => d.count > 0 && d.count !== total)
      .map((d) => ({ label: labelOf(d), value: d.count }));
    if (parts.reduce((sum, p) => sum + p.value, 0) === total) {
      const breakdown = toBreakdown(parts, total);
      if (breakdown) return { parts: breakdown, center: total.toLocaleString(), caption: 'lives impacted' };
    }
  }

  if (!isHidden('demographics')) {
    const parts = (report.demographics || [])
      .filter((d) => d.percentage > 0)
      .map((d) => ({ label: labelOf(d), value: d.percentage, isPercent: true }));
    if (Math.abs(parts.reduce((sum, p) => sum + p.value, 0) - 100) < 0.01) {
      const breakdown = toBreakdown(parts, 100);
      if (breakdown) return { parts: breakdown, center: '100%', caption: 'of people reached' };
    }
  }

  return null;
};

/** First few deliverables that carry a number, for the "At a glance" box. */
export const getGlanceFacts = (report, isHidden, limit = 3) => {
  if (isHidden('deliverables')) return [];
  return (report.deliverables || [])
    .filter((d) => d.count > 0 && labelOf(d))
    .slice(0, limit)
    .map((d) => ({ label: labelOf(d), value: d.count.toLocaleString() }));
};
