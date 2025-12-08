import { BarChart3, Users, TrendingUp, Calculator } from 'lucide-react';
import { UsageMetrics } from '../types/lease';
import { formatCurrency } from '../utils/formatters';

interface DashboardProps {
  metrics: UsageMetrics;
}

export default function Dashboard({ metrics }: DashboardProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Service Analytics Dashboard</h2>
        <p className="text-gray-600">Monitor usage and insights across the platform</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={<Calculator className="w-8 h-8 text-blue-600" />}
          title="Daily calculations"
          value={metrics.dailyCalculations.toString()}
          subtitle="Last 24 hours"
        />
        <MetricCard
          icon={<TrendingUp className="w-8 h-8 text-green-600" />}
          title="Average premium"
          value={formatCurrency(metrics.averagePremium)}
          subtitle="Across all calculations"
        />
        <MetricCard
          icon={<Users className="w-8 h-8 text-orange-600" />}
          title="Total users"
          value={metrics.totalUsers.toLocaleString()}
          subtitle="Since launch"
        />
        <MetricCard
          icon={<BarChart3 className="w-8 h-8 text-purple-600" />}
          title="Premium range"
          value="£10k-£20k"
          subtitle="Most common"
        />
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-6">Extension premium distribution</h3>
        <div className="space-y-4">
          {metrics.premiumDistribution.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="text-base font-semibold">{item.range}</span>
                <span className="text-base text-gray-600">{item.count} calculations</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{
                    width: `${(item.count / Math.max(...metrics.premiumDistribution.map(d => d.count))) * 100}%`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold mb-2">Data insights</h3>
        <ul className="space-y-2 text-base">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>72% of users have leases under 80 years, requiring marriage value calculations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Peak usage occurs on weekday afternoons between 2-4 PM</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>London postcodes account for 45% of all calculations</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
}

function MetricCard({ icon, title, value, subtitle }: MetricCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-start justify-between mb-3">
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
