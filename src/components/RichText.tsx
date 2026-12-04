/** Renders a string with **bold** markers as text + <strong>. Nothing else is interpreted. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-fg">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
