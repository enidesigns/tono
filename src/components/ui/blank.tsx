// A gap in a sentence that you type into. It grows with the words and wraps like the rest of the sentence.
import { useLayoutEffect, useRef } from "react";

interface BlankProps {
  label: string;
  example: string;
  value: string;
  longest: number;
  onChange: (value: string) => void;
}

/** An ordinary text box cannot wrap in the middle of a sentence, so this is an editable piece of text. */
export function Blank({ label, example, value, longest, onChange }: BlankProps) {
  const ref = useRef<HTMLSpanElement>(null);

  // Only touched when the text differs, because rewriting it moves the typing cursor.
  useLayoutEffect(() => {
    const blank = ref.current;
    if (!blank || blank.textContent === value) return;
    blank.textContent = value;
    if (document.activeElement === blank) putCursorAtEnd(blank);
  });

  function read() {
    const blank = ref.current!;
    const typed = blank.textContent!.replace(/[\n\u00a0]/g, " ").slice(0, longest);
    const next = typed.trim() ? typed : "";
    // Puts back anything not allowed, such as new lines, extra length or leftovers from clearing it.
    if (blank.textContent !== next || (!next && blank.childNodes.length)) {
      blank.textContent = next;
      putCursorAtEnd(blank);
    }
    onChange(next);
  }

  // While empty it is a small block, because Safari cannot put the typing cursor in empty inline text.
  return (
    <span
      ref={ref}
      role="textbox"
      tabIndex={0}
      aria-label={label}
      aria-placeholder={example}
      data-example={example}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      onInput={read}
      onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
      className="cursor-text rounded-[10px] bg-chosen shadow-frame box-decoration-clone px-2.5 py-1 font-semibold wrap-anywhere whitespace-pre-wrap outline-none empty:inline-block empty:bg-white empty:shadow-[inset_0_0_0_1.5px_#c9c9d3] empty:hover:shadow-[inset_0_0_0_1.5px_#8d8a97] empty:focus:shadow-none empty:leading-[1.3] empty:whitespace-nowrap empty:font-normal empty:text-[#716d7a] empty:before:content-[attr(data-example)] focus:ring-2 focus:ring-ring"
    />
  );
}

function putCursorAtEnd(blank: HTMLElement) {
  getSelection()?.selectAllChildren(blank);
  getSelection()?.collapseToEnd();
}
