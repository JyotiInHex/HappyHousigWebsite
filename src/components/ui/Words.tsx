type WordsProps = {
  text: string
  em?: string
  delay?: number
  emClass?: string
}

/** Headline that rises word-by-word out of a mask. */
export function Words({ text, em, delay = 0.2, emClass = "" }: WordsProps) {
  let index = 0

  const renderWords = (value: string, className = "") =>
    value.split(" ").filter(Boolean).map((word) => (
      <span key={`${className}-${word}-${index}`} className={`word ${className}`}>
        <span style={{ animationDelay: `${delay + 0.08 * index++}s` }}>{word}&nbsp;</span>
      </span>
    ))

  return (
    <>
      {renderWords(text)}
      {em && renderWords(em, `italic ${emClass}`)}
    </>
  )
}
