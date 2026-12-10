import React, { useLayoutEffect, useRef, useState } from 'react';
import SafeIcon from '../../../../common/SafeIcon';

// Description is clamped to this many lines until the reader expands it.
const CLAMP_CLASS = 'line-clamp-3';

const DeliverableRow = ({ item }) => {
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  // Only offer "Show more" when the clamped description actually overflows.
  useLayoutEffect(() => {
    const el = descRef.current;
    if (!el || expanded) return undefined;
    const measure = () => setOverflows(el.scrollHeight - el.clientHeight > 1);
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [item.description, expanded]);

  const count = item.count?.toLocaleString();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/60 border border-gray-100 hover:border-[#E52321]/20 hover:bg-white transition-all">
      <div className="flex items-start min-w-0 gap-3 sm:gap-4 flex-1">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center flex-shrink-0">
          <SafeIcon icon={item.icon || 'FiBox'} className="text-[#E52321] text-lg sm:text-xl" />
        </div>
        <div className="min-w-0 flex-1 pt-0.5 sm:pt-1">
          <p className="text-sm sm:text-base font-black text-[#0B0D0F] leading-snug break-words">
            {item.name || item.label}
          </p>
          {item.description && (
            <>
              <p
                ref={descRef}
                className={`mt-1 text-xs text-gray-500 font-medium leading-relaxed break-words whitespace-pre-line ${expanded ? '' : CLAMP_CLASS}`}
              >
                {item.description}
              </p>
              {(overflows || expanded) && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#E52321] hover:text-[#B91C1C] transition-colors"
                >
                  {expanded ? 'Show less' : 'Show more'}
                  <SafeIcon icon={expanded ? 'FiChevronUp' : 'FiChevronDown'} className="text-xs" />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile: full-width footer row under the text. sm+: right-hand column. */}
      <div className="flex items-center justify-between sm:block sm:text-right flex-shrink-0 border-t border-gray-100 pt-3 sm:border-0 sm:pt-0 sm:pl-2">
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Verified Volume</p>
        <p className="sm:mt-1 text-lg sm:text-xl font-black text-[#0B0D0F]">{count}</p>
      </div>
    </div>
  );
};

export default DeliverableRow;
