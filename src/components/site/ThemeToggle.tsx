import { themes, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Lets the reader choose the page background tone. Persisted per browser. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Background colour"
      className={cn("flex items-center gap-1.5 border border-cream/25 px-1.5 py-1", className)}
    >
      {themes.map((option) => (
        <button
          key={option.name}
          type="button"
          onClick={() => setTheme(option.name)}
          aria-label={`${option.label} background`}
          aria-pressed={theme === option.name}
          title={`${option.label} background`}
          className={cn(
            "size-4 rounded-full border transition-transform",
            theme === option.name
              ? "scale-110 border-gold ring-1 ring-gold"
              : "border-cream/40 hover:scale-110",
          )}
          style={{ backgroundColor: option.swatch }}
        />
      ))}
    </div>
  );
}
