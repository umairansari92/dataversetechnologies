import { Check } from "lucide-react";

export function ContentList({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="reveal">
      <h2 className="subheading mb-5">{title}</h2>
      <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {items.map((item) => (
          <li
            className="flex gap-3 py-4 leading-relaxed text-[var(--foreground-muted)]"
            key={item}
          >
            <Check
              className="mt-1 shrink-0 text-[var(--accent)]"
              size={18}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
