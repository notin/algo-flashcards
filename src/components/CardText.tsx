/**
 * Renders card text. Segments fenced with ``` are shown as code blocks;
 * everything else is prose with newlines preserved.
 */
export function CardText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const segments = text.split("```");
  return (
    <div className={`space-y-3 ${className}`}>
      {segments.map((segment, i) => {
        if (i % 2 === 1) {
          const code = segment.replace(/^[a-z]*\n/, "");
          return (
            <pre
              key={i}
              className="overflow-x-auto rounded-lg bg-background/80 p-3 font-mono text-xs leading-relaxed text-white/80"
            >
              {code.trim()}
            </pre>
          );
        }
        const prose = segment.trim();
        if (!prose) return null;
        return (
          <p key={i} className="whitespace-pre-wrap">
            {prose}
          </p>
        );
      })}
    </div>
  );
}
