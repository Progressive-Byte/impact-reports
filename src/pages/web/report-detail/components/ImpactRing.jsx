import React from 'react';

// Light tones ordered so neighbouring slices stay distinguishable, including
// for colour-blind readers. Values are always printed in dark text beside them.
const COLORS = ['#7FB3F0', '#F7B089', '#BFA2EA', '#FBD26A', '#F29BAE'];

const RADIUS = 74;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 2.5;

const formatShare = (share) => {
  const pct = share * 100;
  return pct < 1 ? '<1%' : `${Math.round(pct)}%`;
};

const ImpactRing = ({ breakdown }) => {
  const { parts, center, caption } = breakdown;
  let offset = 0;

  return (
    <div className="p-6 sm:flex sm:items-center sm:gap-10 sm:p-8 lg:justify-center lg:gap-16">
      <svg viewBox="0 0 200 200" className="block w-[200px] h-[200px] mx-auto sm:mx-0 flex-shrink-0" aria-hidden="true">
        {parts.map((part, i) => {
          const length = part.share * CIRCUMFERENCE;
          const start = offset;
          offset += length;
          return (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              stroke={COLORS[i]}
              strokeWidth="24"
              strokeDasharray={`${Math.max(length - GAP, 1)} ${CIRCUMFERENCE}`}
              strokeDashoffset={-start}
              transform="rotate(-90 100 100)"
            />
          );
        })}
        <text x="100" y="102" textAnchor="middle" fontSize="27" fontWeight="900" fill="#0B0D0F">{center}</text>
        <text x="100" y="121" textAnchor="middle" fontSize="12.5" fill="#6B7280">{caption}</text>
      </svg>

      <ul className="mt-5 sm:mt-0 flex-1 min-w-0 lg:max-w-xl divide-y divide-gray-100">
        {parts.map((part, i) => (
          <li key={i} className="flex items-center gap-2.5 py-3">
            <span className="w-3 h-3 rounded flex-shrink-0" style={{ backgroundColor: COLORS[i] }} />
            <span className="flex-1 min-w-0 text-sm font-medium text-gray-700 break-words">{part.label}</span>
            {!part.isPercent && (
              <span className="text-[15px] font-extrabold text-[#0B0D0F]">{part.value.toLocaleString()}</span>
            )}
            <span className={`w-9 text-right text-[13px] ${part.isPercent ? 'font-extrabold text-[#0B0D0F]' : 'text-gray-500'}`}>
              {formatShare(part.share)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ImpactRing;
