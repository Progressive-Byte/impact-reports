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
    <div className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/60 border border-gray-100 hover:border-[#E52321]/20 hover:bg-white transition-all">
      <div className="flex items-start min-w-0 gap-4 flex-1">
        {/* Icon is desktop-only; on mobile/tablet the text uses the full card width. */}
        <div className="hidden lg:flex w-12 h-12 rounded-2xl bg-white border border-gray-100 items-center justify-center flex-shrink-0">
          <SafeIcon icon={item.icon || 'FiBox'} className="text-[#E52321] text-xl" />
        </div>
        <div className="min-w-0 flex-1 lg:pt-1">
          <div className="flex items-start justify-between gap-4 lg:block">
            <p className="min-w-0 text-base font-black text-[#0B0D0F] leading-6 break-words">
              {item.name || item.label}
            </p>
            {count && (
              <p className="lg:hidden flex-shrink-0 text-[22px] font-black text-[#0B0D0F] leading-6">{count}</p>
            )}
          </div>
          {item.description && (
            <>
              <p
                ref={descRef}
                className={`mt-2 text-sm text-gray-600 leading-relaxed lg:mt-1 lg:text-xs lg:text-gray-500 lg:font-medium lg:leading-relaxed break-words whitespace-pre-line ${expanded ? '' : CLAMP_CLASS}`}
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

      {/* Desktop only: right-hand column. Mobile/tablet show the count beside the title. */}
      <div className="hidden lg:block text-right flex-shrink-0 pl-2">
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-wider">Verified Volume</p>
        <p className="mt-1 text-xl font-black text-[#0B0D0F]">{count}</p>
      </div>
    </div>
  );
};

export default DeliverableRow;
