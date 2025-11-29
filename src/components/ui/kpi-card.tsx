import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  optimal?: string;
  status?: "normal" | "warning" | "critical";
  icon?: React.ReactNode;
  className?: string;
}

export function KPICard({
  title,
  value,
  unit,
  trend = "stable",
  trendValue,
  optimal,
  status = "normal",
  icon,
  className,
}: KPICardProps) {
  const statusStyles = {
    normal: "border-border",
    warning: "kpi-warning border-warning",
    critical: "kpi-critical border-critical",
  };

  const trendColors = {
    up: "text-success",
    down: "text-critical",
    stable: "text-muted-foreground",
  };

  const TrendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    stable: Minus,
  }[trend];

  return (
    <Card className={cn("p-6 transition-all", statusStyles[status], className)}>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">
            {value}
          </span>
          {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
        </div>

        <div className="flex items-center justify-between text-sm">
          {trendValue && (
            <div className={cn("flex items-center gap-1", trendColors[trend])}>
              <TrendIcon className="h-4 w-4" />
              <span className="font-medium">{trendValue}</span>
            </div>
          )}
          {optimal && (
            <span className="text-muted-foreground">
              Optimal: {optimal}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
