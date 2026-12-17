import React, { useState } from 'react';
import StatTile from './StatTile';
import ImpactRing from './ImpactRing';

const VIEWS = [
  { key: 'numbers', label: 'Numbers' },
  { key: 'chart',   label: 'Chart'   },
];

/**
 * Stats bar. On mobile/tablet, reports with a full breakdown also get a
 * Numbers/Chart switch; desktop always shows the plain number tiles.
 */
const ImpactStats = ({ tiles, breakdown }) => {
  const [view, setView] = useState('numbers');
  const showChart = Boolean(breakdown) && view === 'chart';
  const cols = tiles.length === 1 ? 'md:grid-cols-1' : tiles.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_18px_50px_rgba(0,0,0,0.05)] overflow-hidden">
      {breakdown && (
        <div className="lg:hidden flex items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-gray-100">
          <h2 className="text-[15px] font-black text-[#0B0D0F]">Impact numbers</h2>
          <div className="flex rounded-2xl border border-gray-100 p-1" role="group" aria-label="Show impact as">
            {VIEWS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                aria-pressed={view === key}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-colors ${
                  view === key ? 'bg-[#0B0D0F] text-white' : 'text-gray-500 hover:text-[#0B0D0F]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={`${showChart ? 'hidden lg:grid' : 'grid'} grid-cols-1 ${cols} divide-y md:divide-y-0 md:divide-x divide-gray-100`}>
        {tiles.map(t => <StatTile key={t.title} title={t.title} value={t.value} icon={t.icon} />)}
      </div>

      {showChart && (
        <div className="lg:hidden">
          <ImpactRing breakdown={breakdown} />
        </div>
      )}
    </div>
  );
};

export default ImpactStats;
