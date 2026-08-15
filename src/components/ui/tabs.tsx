import { cn } from "@/lib/utils";

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  items: string[];
}

export function SegmentedTabs({ value, onValueChange, items }: TabsProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-lg border border-borderLine bg-white p-1">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onValueChange(item)}
          className={cn(
            "min-h-10 rounded-md px-4 text-sm font-bold text-mutedText transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean",
            value === item && "bg-primaryNavy text-white",
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
