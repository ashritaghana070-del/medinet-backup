
import { Activity, Users, Hospital, TrendingUp } from 'lucide-react';
import StatCard from './stat-card.tsx';
import RecentActivityChart from './recent-activity-chart';
import SystemNotifications from './system-notifications.tsx';

export default function DashboardOverview() {
  return (
    <div className="p-6 lg:p-8 space-y-6 bg-gradient-to-b from-background to-background">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">System Overview</h1>
          <p className="text-muted-foreground mt-2">Welcome back, Super Admin</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Hospitals"
          value="247"
          change="+12 this month"
          icon={<Hospital className="w-6 h-6" />}
          trend="up"
        />
        <StatCard
          label="Total Doctors"
          value="1,825"
          change="+48 this month"
          icon={<Users className="w-6 h-6" />}
          trend="up"
        />
        <StatCard
          label="Active Appointments"
          value="5,420"
          change="+342 today"
          icon={<Activity className="w-6 h-6" />}
          trend="up"
        />
        <StatCard
          label="Revenue"
          value="$428.5K"
          change="+23% this month"
          icon={<TrendingUp className="w-6 h-6" />}
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivityChart />
        </div>
        <div>
          <SystemNotifications />
        </div>
      </div>
    </div>
  );
}
