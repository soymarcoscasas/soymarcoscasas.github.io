import { cn } from "@/lib/utils";

export function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs leading-5 text-accent-text transition-colors duration-300">
      {children}
    </li>
  );
}

export function TagList({ tags, label, className }: { tags: string[]; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </ul>
  );
}
