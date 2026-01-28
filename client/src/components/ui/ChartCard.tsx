import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChartCardProps {
  title: string;
  children: ReactNode;
  className?: string;
  description?: string;
}

export function ChartCard({ title, children, className, description }: ChartCardProps) {
  return (
    <div className={cn(
      "bg-card rounded-2xl border border-border/50 shadow-sm p-6 flex flex-col",
      className
    )}>
      <div className="mb-6">
        <h3 className="text-lg font-bold font-display text-foreground">{title}</h3>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      <div className="flex-1 w-full min-h-[250px] max-h-[300px]">
        {children}
      </div>
    </div>
  );
}
