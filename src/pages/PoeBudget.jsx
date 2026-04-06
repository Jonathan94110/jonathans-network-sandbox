import { Zap, AlertTriangle } from 'lucide-react';
import { poeBudgetData } from '../data/extendedData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function PoeBudget() {
  const totalBudget = poeBudgetData.reduce((s, sw) => s + sw.budget, 0);
  const totalUsed = poeBudgetData.reduce((s, sw) => s + sw.allocated, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">PoE Budget Calculator</h1>
        <p className="text-sm text-brand-muted mt-1">Real-time power draw vs switch capacity</p>
      </div>

      {/* Overall summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{totalBudget}W</div>
          <div className="text-xs text-brand-muted">Total Budget</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-brand-yellow">{totalUsed}W</div>
          <div className="text-xs text-brand-muted">Allocated</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-status-online">{totalBudget - totalUsed}W</div>
          <div className="text-xs text-brand-muted">Available</div>
        </div>
        <div className="bg-brand-card border border-brand-border rounded-xl p-4">
          <div className="text-2xl font-bold text-white">{Math.round((totalUsed / totalBudget) * 100)}%</div>
          <div className="text-xs text-brand-muted">Utilization</div>
        </div>
      </div>

      {/* Per-switch breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {poeBudgetData.map(sw => {
          const pct = Math.round((sw.allocated / sw.budget) * 100);
          const pieData = [{ name: 'Used', value: sw.allocated }, { name: 'Free', value: sw.budget - sw.allocated }];
          return (
            <div key={sw.switch} className="bg-brand-card border border-brand-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">{sw.switch}</h3>
                  <div className="text-[10px] text-brand-muted">{sw.model}</div>
                </div>
                {pct > 80 && <AlertTriangle size={16} className="text-status-warning" />}
              </div>

              <ResponsiveContainer width="100%" height={120}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={35} outerRadius={50}>
                    <Cell fill="#FFD600" />
                    <Cell fill="#2A2A2A" />
                  </Pie>
                  <Tooltip content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    return <div className="bg-brand-dark border border-brand-border rounded-lg p-2 text-xs text-white">{payload[0].name}: {payload[0].value}W</div>;
                  }} />
                </PieChart>
              </ResponsiveContainer>

              <div className="text-center mb-3">
                <span className="text-xl font-bold text-white">{pct}%</span>
                <span className="text-xs text-brand-muted ml-1">{sw.allocated}W / {sw.budget}W</span>
              </div>

              <div className="space-y-1.5">
                {sw.devices.filter(d => d.draw > 0).map((d, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-brand-muted">{d.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono">{d.draw}W</span>
                      <span className="text-[10px] text-brand-muted">{d.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
