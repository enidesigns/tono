// Shows a line of text word by word, or a grey bar while Tono is still writing it.
interface WordsProps {
  text?: string;
  /** Width of the grey bar, as a class. */
  bar?: string;
}

export function Words({ text, bar = "w-32" }: WordsProps) {
  if (text === undefined) return <span className={`inline-block h-3.5 max-w-full animate-pulse rounded-full bg-[#e3e3e8] align-middle motion-reduce:animate-none ${bar}`} />;
  return (
    <span key={text}>
      {text.split(" ").map((word, index) => (
        <span key={index}>
          <span className="word" style={{ "--n": index } as React.CSSProperties}>
            {word}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}
