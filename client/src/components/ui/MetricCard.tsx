import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string; // e.g. "text-blue-500"
  bgClass?: string; // e.g. "bg-blue-500/10"
  className?: string;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  colorClass = "text-primary",
  bgClass = "bg-primary/10",
  className,
}: MetricCardProps) {
  return (
    <div className={cn(
      "bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300",
      className
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1 truncate">{title}</p>
          <h3 className="text-2xl font-bold font-display tracking-tight text-foreground break-words">
            {value}
          </h3>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={cn(
                "text-xs font-semibold px-1.5 py-0.5 rounded-md",
                trendUp ? "text-emerald-600 bg-emerald-500/10" : "text-rose-600 bg-rose-500/10"
              )}>
                {trend}
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl", bgClass)}>
          <Icon className={cn("w-6 h-6", colorClass)} />
        </div>
      </div>
    </div>
  );
}
