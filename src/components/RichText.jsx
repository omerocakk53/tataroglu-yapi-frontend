export function RichText({ text = '', className = '' }) {
  const lines = String(text).split('\n')

  return (
    <span className={className}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.split(/(\*[^*]+\*)/).map((part, partIndex) =>
            part.startsWith('*') && part.endsWith('*') ? (
              <em key={partIndex} className="italic-accent">
                {part.slice(1, -1)}
              </em>
            ) : (
              <span key={partIndex}>{part}</span>
            ),
          )}
        </span>
      ))}
    </span>
  )
}
