export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 px-6 py-2">
      <div className="flex-1 h-px bg-border/30" />
      <div className="flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-clay/30" />
        <span className="w-1.5 h-1.5 rounded-full bg-clay/50" />
        <span className="w-1 h-1 rounded-full bg-clay/30" />
      </div>
      <div className="flex-1 h-px bg-border/30" />
    </div>
  );
}
