export function SectionHeading({ id, number, label }: { id: string; number: string; label: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/85 px-6 py-4 backdrop-blur-md md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <h2 id={id} className="font-mono text-sm tracking-wide text-foreground lowercase">
        <span aria-hidden="true" className="text-accent-text">
          {number} ·{" "}
        </span>
        {label}
      </h2>
    </div>
  );
}
