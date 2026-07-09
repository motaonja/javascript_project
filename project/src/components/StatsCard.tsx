import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="stats-card">
      <div className={`stats-card-icon bg-${color}/10`}>
        <Icon className={`h-6 w-6 text-${color}`} />
      </div>
      <div>
        <h3 className="stats-card-title">{title}</h3>
        <p className={`stats-card-value text-${color}`}>{value}</p>
      </div>
    </div>
  );
};

export default StatsCard;