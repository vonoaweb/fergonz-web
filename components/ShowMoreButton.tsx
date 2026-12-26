'use client';

interface ShowMoreButtonProps {
  expanded: boolean;
  onToggle: () => void;
  /** Label while collapsed, e.g. "Show all 19 projects". */
  more: string;
  /** Section to bring back into view after collapsing. */
  sectionId?: string;
  className?: string;
}

/**
 * Collapsed items stay in the HTML (hidden with CSS), so search engines and
 * the browser's own page still carry the full list.
 */
export default function ShowMoreButton({
  expanded,
  onToggle,
  more,
  sectionId,
  className = 'mt-10 md:mt-12',
}: ShowMoreButtonProps) {
  const handleClick = () => {
    onToggle();
    // Collapsing removes thousands of pixels above the reader: without this
    // they would land in a different section.
    if (expanded && sectionId) {
      requestAnimationFrame(() =>
        document.getElementById(sectionId)?.scrollIntoView({ block: 'start' })
      );
    }
  };

  return (
    <div className={`flex justify-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={expanded}
        className="px-8 py-4 border border-gray-300 dark:border-white/25 text-gray-900 dark:text-white font-mono text-xs md:text-sm uppercase tracking-widest hover:border-cyan-500 dark:hover:border-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 transition-colors duration-300"
      >
        {expanded ? 'Show less' : more}
      </button>
    </div>
  );
}
