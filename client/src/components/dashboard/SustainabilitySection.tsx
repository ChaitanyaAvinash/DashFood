import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  RadialBarChart, RadialBar, Legend
} from 'recharts';
import { Leaf, Heart, Star, MapPin } from 'lucide-react';
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import type { SustainabilityKPIs } from "@shared/schema";

interface Props {
  data: SustainabilityKPIs;
}

const THEME_COLOR = "#0d9488"; // Teal-600

export function SustainabilitySection({ data }: Props) {
  const ratingData = [
    { name: 'Donating Restaurants', rating: data.avgRatingDonating, fill: '#0d9488' },
    { name: 'Non-Donating Restaurants', rating: data.avgRatingNonDonating, fill: '#94a3b8' },
  ];

  const sdgData = [
    { goal: 'SDG 2: Zero Hunger', progress: data.percentOrdersDonating, fill: '#ef4444' },
    { goal: 'SDG 12: Responsible Consumption', progress: data.percentRestaurantsDonating, fill: '#f59e0b' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* SDG Goals Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl border border-border/50 p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900 rounded-lg text-emerald-600">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-display">UN Sustainable Development Goals</h3>
          </div>
          <div className="space-y-6">
            {sdgData.map((sdg) => (
              <div key={sdg.goal} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{sdg.goal}</span>
                  <span className="text-muted-foreground">{sdg.progress.toFixed(1)}%</span>
                </div>
                <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${sdg.progress}%`, backgroundColor: sdg.fill }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <ChartCard title="Satisfaction Comparison" description="Avg Rating: Donating vs Non-Donating Restaurants">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ratingData} margin={{ top: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 11}} />
              <YAxis domain={[0, 5]} />
              <Tooltip 
                 cursor={{fill: 'rgba(0,0,0,0.05)'}}
                 formatter={(val: number) => val.toFixed(2)}
                 contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="rating" radius={[8, 8, 0, 0]} barSize={60}>
                {ratingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Restaurant Participation"
          value={`${data.percentRestaurantsDonating.toFixed(2)}%`}
          icon={Heart}
          colorClass="text-rose-500"
          bgClass="bg-rose-500/10"
        />
        <MetricCard
          title="Orders with Donation"
          value={`${data.percentOrdersDonating.toFixed(2)}%`}
          icon={Leaf}
          colorClass="text-emerald-600"
          bgClass="bg-emerald-600/10"
        />
        <MetricCard
          title="Avg Rating (Donors)"
          value={data.avgRatingDonating.toFixed(2)}
          icon={Star}
          colorClass="text-yellow-500"
          bgClass="bg-yellow-500/10"
        />
        <MetricCard
          title="Top Donating City"
          value={data.cityWiseDonation.sort((a,b) => b.participationRate - a.participationRate)[0]?.city || 'N/A'}
          icon={MapPin}
          colorClass="text-blue-500"
          bgClass="bg-blue-500/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* City Participation Chart */}
        <ChartCard title="Donation Participation by City">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.cityWiseDonation} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} horizontal={true} vertical={false} />
              <XAxis type="number" domain={[0, 100]} unit="%" hide />
              <YAxis dataKey="city" type="category" width={80} tick={{fontSize: 12}} />
              <Tooltip 
                formatter={(val: number) => `${val.toFixed(2)}%`}
                cursor={{fill: 'transparent'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="participationRate" radius={[0, 4, 4, 0]} barSize={32}>
                {data.cityWiseDonation.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.participationRate > 50 ? '#0d9488' : '#5eead4'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Customer Satisfaction Comparison */}
        <ChartCard title="Customer Satisfaction Impact" description="Do sustainable practices lead to happier customers?">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ratingData} margin={{ top: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 5]} />
              <Tooltip 
                 cursor={{fill: 'rgba(0,0,0,0.05)'}}
                 formatter={(val: number) => val.toFixed(2)}
                 contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="rating" radius={[8, 8, 0, 0]} barSize={60}>
                {ratingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
