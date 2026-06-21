import { DashboardStats } from '@/types/dashboard';
import { format, formatDistance } from 'date-fns';
import {
  ClipboardDocumentCheckIcon,
  BriefcaseIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

interface RecentActivityProps {
  activities: NonNullable<DashboardStats['recentActivity']>;
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const currentDate = new Date();
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'SERVICE_REQUEST':
        return ClipboardDocumentCheckIcon;
      case 'PROJECT':
        return BriefcaseIcon;
      case 'TEAM':
        return UserGroupIcon;
      default:
        return ClipboardDocumentCheckIcon;
    }
  };

  return (
    <div className="flow-root">
      <ul role="list" className="-mb-8">
        {activities.map((activity, activityIdx) => {
          const Icon = getIcon(activity.type);
          return (
            <li key={activity.id}>
              <div className="relative pb-8">
                {activityIdx !== activities.length - 1 ? (
                  <span
                    className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="relative flex items-start space-x-3">
                  <div className="relative">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ring-8 ring-white">
                      <Icon
                        className="h-5 w-5 text-gray-500"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div>
                      <div className="text-sm">
                        <span className="font-medium text-gray-900">
                          {activity.action}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {activity.description}
                      </p>
                      <p className="mt-2 text-sm text-gray-500">
                        {formatDistance(new Date(activity.timestamp), currentDate, {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
