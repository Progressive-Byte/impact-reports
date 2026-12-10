import React, { useLayoutEffect, useRef, useState } from 'react';
import SafeIcon from './SafeIcon';

/**
 * Clamps long rich content to `collapsedHeight` with a fade-out, and shows a
 * Read more / Show less control only when the content actually overflows.
 */
const ReadMoreText = ({ children, collapsedHeight = 340 }) => {
  const innerRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const measure = () => setOverflowing(el.offsetHeight > collapsedHeight + 8);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children, collapsedHeight]);

  const clamped = overflowing && !expanded;

  return (
    <div>
      <div className="relative">
        <div
          className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
          style={{ maxHeight: clamped ? collapsedHeight : undefined }}
        >
          <div ref={innerRef}>{children}</div>
        </div>
        {clamped && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/85 to-transparent" />
        )}
      </div>

      {overflowing && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#0B0D0F] transition-colors hover:border-[#E52321] hover:text-[#E52321] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E52321]/30"
          >
            {expanded ? 'Show less' : 'Read more'}
            <SafeIcon
              icon="FiChevronDown"
              className={`text-base transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}
    </div>
  );
};

export default ReadMoreText;
