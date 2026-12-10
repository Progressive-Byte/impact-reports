// Default cover image for reports that have no thumbnail/image set in the admin panel.
export const DEFAULT_REPORT_IMAGE =
  'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1200&q=80';

// <img onError> handler: swap a broken image for the default (once, to avoid loops).
export const handleReportImageError = (e) => {
  e.currentTarget.onerror = null;
  if (e.currentTarget.src !== DEFAULT_REPORT_IMAGE) e.currentTarget.src = DEFAULT_REPORT_IMAGE;
};
