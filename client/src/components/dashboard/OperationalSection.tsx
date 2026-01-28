import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line
} from 'recharts';
import { Clock, Truck, AlertTriangle, UserCheck } from 'lucide-react';
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import type { OperationalKPIs } from "@shared/schema";

interface Props {
  data: OperationalKPIs;
}

const THEME_COLOR = "#3b82f6"; // Blue-500

export function OperationalSection({ data }: Props) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Avg Delivery Time"
          value={`${data.avgDeliveryTime.toFixed(2)} min`}
          icon={Clock}
          colorClass="text-blue-600"
          bgClass="bg-blue-600/10"
        />
        <MetricCard
          title="Avg Delay"
          value={`${data.avgDelay.toFixed(2)} min`}
          icon={AlertTriangle}
          colorClass="text-amber-600"
          bgClass="bg-amber-600/10"
        />
        <MetricCard
          title="On-Time Rate"
          value={`${data.onTimeDeliveryRate.toFixed(2)}%`}
          icon={Truck}
          colorClass="text-emerald-600"
          bgClass="bg-emerald-600/10"
        />
        <MetricCard
          title="Top Performing Agent"
          value={data.agentPerformance[0]?.agentId || "N/A"}
          icon={UserCheck}
          colorClass="text-indigo-600"
          bgClass="bg-indigo-600/10"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Average Delay by City">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.delayByCity} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} horizontal={true} vertical={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="city" type="category" width={80} tick={{fontSize: 12}} />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                formatter={(value: number) => value.toFixed(2)}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="avgDelay" fill={THEME_COLOR} radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Delay Impact by Weather">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.delayByWeather}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
              <XAxis dataKey="weather" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip 
                cursor={{fill: 'rgba(0,0,0,0.05)'}}
                formatter={(value: number) => value.toFixed(2)}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="avgDelay" fill={THEME_COLOR} radius={[4, 4, 0, 0]} barSize={40}>
                {data.delayByWeather.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.weather === 'Stormy' ? '#ef4444' : entry.weather === 'Rainy' ? '#f59e0b' : THEME_COLOR} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Performance Table */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-lg font-bold font-display">Agent Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Agent ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Orders</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg Rating</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {data.agentPerformance.map((agent) => (
                <tr key={agent.agentId} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{agent.agentId}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{agent.totalOrders}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">{agent.avgRating.toFixed(2)}</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <div 
                            key={star} 
                            className={`w-1.5 h-1.5 rounded-full ${star <= agent.avgRating ? 'bg-yellow-400' : 'bg-gray-200'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      agent.avgRating >= 4.5 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {agent.avgRating >= 4.5 ? 'Top Rated' : 'Standard'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
