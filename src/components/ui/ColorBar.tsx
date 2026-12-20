const colors = [
  "bg-accent-cyan",
  "bg-accent-indigo",
  "bg-accent-purple",
  "bg-accent-green",
  "bg-accent-orange",
  "bg-accent-red",
];

export default function ColorBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-1.5 ${className}`} aria-hidden>
      {colors.map((c) => (
        <span key={c} className={`h-1 w-6 rounded-full ${c}`} />
      ))}
    </div>
  );
}
