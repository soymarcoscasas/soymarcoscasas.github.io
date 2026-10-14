export function RouteDivider() {
  return (
    <div aria-hidden="true" className="my-16 flex items-center gap-3 lg:my-24">
      <span className="size-1.5 shrink-0 rounded-full bg-accent/70" />
      <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-route)_0_6px,transparent_6px_12px)]" />
    </div>
  );
}
