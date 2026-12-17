const LEAD_MAX_CHARS = 180;
const SENTENCES_PER_PARAGRAPH = 2;
const LEAD_CLASS = 'text-lg leading-normal font-semibold text-[#0B0D0F]';
const PERCENT = /\d[\d.,]*%/g;
// "Dr. Smith" must not be treated as the end of a sentence.
const ABBREVIATION = /(?:^|[\s(])(?:Dr|Mr|Mrs|Ms|St|No|vs|approx|e\.g|i\.e|[A-Z])\.\s*$/;

const splitSentences = (text) => {
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return [text];
  const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  return [...segmenter.segment(text)].reduce((out, { segment }) => {
    if (out.length && ABBREVIATION.test(out[out.length - 1])) out[out.length - 1] += segment;
    else out.push(segment);
    return out;
  }, []);
};

const boldPercentages = (doc) => {
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    if (node.parentElement.closest('strong, b, h1, h2, h3, a')) return;
    const text = node.textContent;
    const fragment = doc.createDocumentFragment();
    let last = 0;
    for (const match of text.matchAll(PERCENT)) {
      fragment.append(text.slice(last, match.index));
      const strong = doc.createElement('strong');
      strong.textContent = match[0];
      fragment.append(strong);
      last = match.index + match[0].length;
    }
    if (!last) return;
    fragment.append(text.slice(last));
    node.replaceWith(fragment);
  });
};

/**
 * Re-breaks narrative rich text for small screens: short paragraphs, a larger
 * opening sentence and bold percentages. Wording and order never change, and
 * paragraphs that already contain formatting (links, bold, …) are not split.
 */
export const toMobileNarrative = (html) => {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');

  [...doc.body.children].forEach((block, blockIndex) => {
    if (block.tagName !== 'P' || block.children.length > 0 || !block.textContent.trim()) return;

    const sentences = splitSentences(block.textContent);
    const groups = [];
    const hasLead = blockIndex === 0 && sentences[0].trim().length <= LEAD_MAX_CHARS;
    if (hasLead) groups.push([sentences.shift()]);
    while (sentences.length) groups.push(sentences.splice(0, SENTENCES_PER_PARAGRAPH));

    block.replaceWith(...groups.map((group, i) => {
      const p = doc.createElement('p');
      p.textContent = group.join('').trim();
      if (hasLead && i === 0) p.className = LEAD_CLASS;
      return p;
    }));
  });

  boldPercentages(doc);
  return doc.body.innerHTML;
};
