export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-7 text-[#6A6156] leading-relaxed font-light">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-serif text-2xl font-normal text-[#231F1B] pt-7 border-t border-[#DDD4C6] first:border-t-0 first:pt-0"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="font-serif text-lg font-medium text-[#231F1B]">
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul
              key={idx}
              className="list-disc pl-6 space-y-2.5 text-sm sm:text-[15px] marker:text-[#9A6B42]"
            >
              {lines.map((l, i) => (
                <li key={i}>{l.trim().replace(/^-\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
