import { useLocation } from "wouter";
import { Shell } from "@/components/layout/Shell";
import { OperationalSection } from "@/components/dashboard/OperationalSection";
import { BusinessSection } from "@/components/dashboard/BusinessSection";
import { SustainabilitySection } from "@/components/dashboard/SustainabilitySection";
import { useDashboardData } from "@/hooks/use-dashboard";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const [location] = useLocation();
  const { data, isLoading, error } = useDashboardData();

  const getTitle = () => {
    switch(location) {
      case '/': return { title: 'Operational Overview', subtitle: 'Real-time delivery logistics and performance metrics' };
      case '/business': return { title: 'Business Intelligence', subtitle: 'Revenue analysis and financial health indicators' };
      case '/sustainability': return { title: 'Sustainability Impact', subtitle: 'Environmental footprint and social responsibility tracking' };
      default: return { title: 'Dashboard', subtitle: 'Overview' };
    }
  };

  const headerInfo = getTitle();

  if (isLoading) {
    return (
      <Shell>
        <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
          <div className="p-4 rounded-full bg-primary/10 animate-pulse">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
          <p className="text-muted-foreground font-medium animate-pulse">Aggregating real-time data...</p>
        </div>
      </Shell>
    );
  }

  if (error || !data) {
    return (
      <Shell>
        <div className="h-[80vh] flex flex-col items-center justify-center text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold font-display text-destructive mb-2">Failed to load dashboard</h2>
          <p className="text-muted-foreground mb-6">We couldn't fetch the latest metrics. This might be due to a network issue or server maintenance.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mb-4">
        <h1 className="text-2xl font-bold font-display text-foreground">{headerInfo.title}</h1>
        <p className="text-muted-foreground mt-1 text-sm">{headerInfo.subtitle}</p>
      </div>

      {location === '/' && <OperationalSection data={data.operational} />}
      {location === '/business' && <BusinessSection data={data.business} />}
      {location === '/sustainability' && <SustainabilitySection data={data.sustainability} />}
    </Shell>
  );
}
