import React from 'react';
import { Send, ArrowRight, Trash2, CheckCircle, HelpCircle } from 'lucide-react';

const ActivityFeed = ({ activities }) => {
  const getRelativeTime = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const getActivityIconAndColor = (action) => {
    const act = action.toLowerCase();
    if (act.includes('applied')) {
      return {
        icon: <Send size={11} className="text-orange-500" />,
        bgClass: 'activity-badge-orange',
      };
    }
    if (act.includes('deleted')) {
      return {
        icon: <Trash2 size={11} className="text-red-500" />,
        bgClass: 'activity-badge-red',
      };
    }
    if (act.includes('moved') || act.includes('updated') || act.includes('status')) {
      return {
        icon: <ArrowRight size={11} className="text-orange-500" />,
        bgClass: 'activity-badge-orange',
      };
    }
    if (act.includes('selected') || act.includes('offered')) {
      return {
        icon: <CheckCircle size={11} className="text-emerald-500" />,
        bgClass: 'activity-badge-emerald',
      };
    }
    return {
      icon: <HelpCircle size={11} className="text-zinc-550" />,
      bgClass: 'activity-badge-zinc',
    };
  };

  return (
    <div className="activity-feed select-none">
      {activities.length === 0 ? (
        <p className="no-activities-text font-mono text-[11px] text-zinc-400">[ Telemetry: No logs recorded ]</p>
      ) : (
        <div className="flex flex-col gap-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-zinc-800/40">
          {activities.map((act) => {
            const config = getActivityIconAndColor(act.action);
            return (
              <div key={act._id} className="flex items-start gap-3 relative z-10 pl-1">
                <div className={`flex items-center justify-center w-5 h-5 rounded-full border ${config.bgClass}`}>
                  {config.icon}
                </div>
                <div className="flex flex-col leading-tight">
                  <p className="font-mono text-[11.5px] telemetry-action-text">
                    [ {act.action} ]
                  </p>
                  <span className="telemetry-mono text-[9.5px] text-zinc-400 mt-0.5">
                    {getRelativeTime(act.timestamp)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;
