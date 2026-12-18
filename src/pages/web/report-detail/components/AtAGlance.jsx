import React from 'react';

/** Key numbers above the long text: rows on phones, side by side on tablets. */
const AtAGlance = ({ facts }) => {
  if (!facts?.length) return null;

  return (
    <div className="mb-6 rounded-2xl bg-[#F9FAFB] border border-gray-100 px-[18px] pt-4 pb-1.5 sm:pb-4">
      <h3 className="text-xs font-black text-[#E52321] mb-1.5">At a glance</h3>
      <dl className="divide-y divide-gray-200 sm:flex sm:gap-5 sm:divide-y-0">
        {facts.map((fact, i) => (
          <div key={i} className="flex flex-row-reverse items-center justify-end gap-3.5 py-2.5 sm:flex-1 sm:flex-col-reverse sm:items-start sm:gap-0.5 sm:py-0 min-w-0">
            <dt className="min-w-0 text-[15px] leading-snug text-gray-700 break-words">{fact.label}</dt>
            <dd className="min-w-[86px] flex-shrink-0 text-2xl font-black tracking-tight text-[#0B0D0F]">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default AtAGlance;
