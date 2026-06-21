import React from 'react';

const StatsCard = ({ title, value, icon, trend, colorClass }) => {
  return (
    <div className={`stats-card-premium ${colorClass || ''}`}>
      <div className="flex items-center justify-between text-zinc-400">
        <span className="label">{title}</span>
        {icon && <span className="text-zinc-400">{icon}</span>}
      </div>
      <div className="flex items-baseline justify-between mt-1">
        <span className="value">{value}</span>
        {trend && (
          <span className={`telemetry-mono text-[10px] font-semibold ${trend.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
