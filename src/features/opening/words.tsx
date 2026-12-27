// Shows a line of text, bringing it in word by word whenever it changes.
interface WordsProps {
  text: string;
}

export function Words({ text }: WordsProps) {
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
