import React, { useMemo } from 'react';
import ReadMoreText from '../../../../common/ReadMoreText';
import SafeIcon from '../../../../common/SafeIcon';
import { toMobileNarrative } from '../../../../utils/narrativeHtml';
import { getGlanceFacts } from '../../../../utils/impactBreakdown';
import AtAGlance from './AtAGlance';

const PROSE_CLASS =
  'rich-text-output rich-text-justify max-w-[70ch] text-[15px] leading-[1.9] text-gray-700 sm:text-[16.5px]';

const MOBILE_PROSE_CLASS = 'rich-text-output text-left text-base leading-[1.65] text-gray-700';

const SectionHeader = ({ eyebrow, title, subtitle, icon }) => (
  <div className="flex items-start gap-3.5">
    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#0B0D0F] text-white flex items-center justify-center flex-shrink-0">
      <SafeIcon icon={icon} className="text-lg sm:text-xl" />
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#E52321] mb-1">{eyebrow}</p>
      <h2 className="text-lg sm:text-2xl font-black text-[#0B0D0F] tracking-tight leading-tight">{title}</h2>
      {subtitle && <p className="mt-1 text-xs sm:text-[13px] text-gray-500 leading-relaxed">{subtitle}</p>}
    </div>
  </div>
);

const NarrativeSection = ({ eyebrow, title, subtitle, icon, html, facts }) => {
  const mobileHtml = useMemo(() => toMobileNarrative(html), [html]);

  return (
    <section className="bg-white rounded-[2rem] shadow-[0_18px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
      <div className="px-6 sm:px-10 pt-6 sm:pt-8 pb-5 sm:pb-6 border-b border-gray-100">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} icon={icon} />
      </div>
      <div className="px-6 sm:px-10 py-6 sm:py-8">
        {/* Mobile/tablet: key numbers and short, left-aligned paragraphs */}
        <div className="lg:hidden">
          <AtAGlance facts={facts} />
          <ReadMoreText collapsedHeight={340}>
            <div
              className={MOBILE_PROSE_CLASS}
              lang="en"
              dangerouslySetInnerHTML={{ __html: mobileHtml }}
            />
          </ReadMoreText>
        </div>
        {/* Desktop: original layout */}
        <div className="hidden lg:block">
          <ReadMoreText collapsedHeight={340}>
            <div
              className={PROSE_CLASS}
              lang="en"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </ReadMoreText>
        </div>
      </div>
    </section>
  );
};

const ProjectBrief = ({ report, hiddenFields }) => {
  const isHidden = (key) => hiddenFields?.has ? hiddenFields.has(key) : (hiddenFields || []).includes(key);

  const shortId = report.projectId || `REP-${report.id.slice(-6).toUpperCase()}`;

  const metaCards = [
    !isHidden('actualProjectId') && { label: 'Project ID',        value: shortId },
    !isHidden('sector')          && { label: 'Sector' + ((report.sector || []).length > 1 ? 's' : ''), value: (report.sector || []).join(', ') },
    !isHidden('region')          && { label: 'Operational Region', value: report.region },
  ].filter(Boolean);

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="bg-white rounded-[2rem] shadow-[0_18px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
        <div className="px-6 sm:px-10 pt-6 sm:pt-8 pb-5 sm:pb-6 border-b border-gray-100">
          <SectionHeader
            eyebrow="Overview"
            title="Executive Summary"
            subtitle="Key facts and narrative overview of this project."
            icon="FiFileText"
          />
        </div>

        {metaCards.length > 0 && (
          <div className="p-5 sm:p-8">
            <div className={`grid grid-cols-1 gap-3 sm:gap-4 ${metaCards.length === 1 ? 'sm:grid-cols-1' : metaCards.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
              {metaCards.map(({ label, value }) => (
                <div key={label} className="rounded-2xl bg-gray-50/70 border border-gray-100 px-5 py-4">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">{label}</p>
                  <p className="text-sm font-bold text-[#0B0D0F] break-words">{value || '—'}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {!isHidden('projectBackground') && report.projectBackground && (
        <NarrativeSection
          eyebrow="Section 01"
          title="Project Background"
          subtitle="The need, context and communities this project serves."
          icon="FiBookOpen"
          html={report.projectBackground}
          facts={getGlanceFacts(report, isHidden)}
        />
      )}

      {!isHidden('strategicResponse') && report.strategicResponse && (
        <NarrativeSection
          eyebrow="Section 02"
          title="Strategic Response"
          subtitle="How our teams delivered on the ground."
          icon="FiTarget"
          html={report.strategicResponse}
        />
      )}
    </div>
  );
};

export default ProjectBrief;
