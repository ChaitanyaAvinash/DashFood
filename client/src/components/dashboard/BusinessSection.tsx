import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { IndianRupee, TrendingUp, CreditCard } from 'lucide-react';
import { MetricCard } from "@/components/ui/MetricCard";
import { ChartCard } from "@/components/ui/ChartCard";
import type { BusinessKPIs } from "@shared/schema";

interface Props {
  data: BusinessKPIs;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']; // Emerald, Blue, Amber, Red
const THEME_COLOR = "#10b981"; // Emerald-500

export function BusinessSection({ data }: Props) {
  // Format currency
  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);

  // Calculate Pearson correlation coefficient
  const calculateCorrelation = (data: { orderValue: number; delay: number }[]) => {
    if (data.length < 2) return 0;
    const n = data.length;
    const sumX = data.reduce((acc, curr) => acc + curr.orderValue, 0);
    const sumY = data.reduce((acc, curr) => acc + curr.delay, 0);
    const sumXY = data.reduce((acc, curr) => acc + (curr.orderValue * curr.delay), 0);
    const sumX2 = data.reduce((acc, curr) => acc + (curr.orderValue * curr.orderValue), 0);
    const sumY2 = data.reduce((acc, curr) => acc + (curr.delay * curr.delay), 0);
    
    const numerator = (n * sumXY) - (sumX * sumY);
    const denominator = Math.sqrt(((n * sumX2) - (sumX * sumX)) * ((n * sumY2) - (sumY * sumY)));
    
    if (denominator === 0) return 0;
    return numerator / denominator;
  };

  const correlation = calculateCorrelation(data.orderValueVsDelay);
  const correlationText = correlation > 0.5 ? "Strong Positive" : correlation > 0.1 ? "Weak Positive" : correlation < -0.5 ? "Strong Negative" : correlation < -0.1 ? "Weak Negative" : "Negligible";

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(data.totalRevenue)}
          icon={IndianRupee}
          colorClass="text-emerald-600"
          bgClass="bg-emerald-600/10"
          trend="+12.5%"
          trendUp={true}
        />
        <MetricCard
          title="Avg Order Value"
          value={formatCurrency(data.totalRevenue / data.ordersByPaymentMode.reduce((acc, curr) => acc + curr.count, 0))}
          icon={TrendingUp}
          colorClass="text-violet-600"
          bgClass="bg-violet-600/10"
        />
        <MetricCard
          title="Correlation Coefficient"
          value={correlation.toFixed(3)}
          icon={TrendingUp}
          colorClass="text-blue-600"
          bgClass="bg-blue-600/10"
          trend={correlationText}
          trendUp={correlation > 0}
        />
        <MetricCard
          title="Most Used Payment"
          value={data.ordersByPaymentMode.sort((a,b) => b.count - a.count)[0]?.mode || "N/A"}
          icon={CreditCard}
          colorClass="text-pink-600"
          bgClass="bg-pink-600/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue by City - Wide Chart */}
        <ChartCard title="Revenue Distribution by City" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.revenueByCity} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
              <XAxis dataKey="city" tick={{fontSize: 12}} />
              <YAxis tickFormatter={(val) => `₹${val/1000}k`} tick={{fontSize: 12}} />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                cursor={{fill: 'rgba(0,0,0,0.05)'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="revenue" fill={THEME_COLOR} radius={[4, 4, 0, 0]} barSize={50}>
                {data.revenueByCity.map((entry, index) => (
                  <Cell key={`cell-${index}`} fillOpacity={0.8 + (index * 0.05)} fill={THEME_COLOR} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Payment Methods - Donut Chart */}
        <ChartCard title="Payment Methods">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.ordersByPaymentMode}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="count"
              >
                {data.ordersByPaymentMode.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {data.ordersByPaymentMode.map((entry, index) => (
              <div key={entry.mode} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-muted-foreground">{entry.mode}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Order Value vs Delay - Scatter Plot */}
      <ChartCard title="Correlation: Order Value vs Delay" description="Does order size affect delivery speed?">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid opacity={0.3} />
            <XAxis type="number" dataKey="orderValue" name="Order Value" unit="₹" tick={{fontSize: 12}} />
            <YAxis type="number" dataKey="delay" name="Delay" unit=" min" tick={{fontSize: 12}} />
            <ZAxis type="number" range={[50, 400]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }} 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Scatter name="Orders" data={data.orderValueVsDelay} fill="#8884d8" fillOpacity={0.6}>
              {data.orderValueVsDelay.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.delay > 30 ? '#ef4444' : '#3b82f6'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
