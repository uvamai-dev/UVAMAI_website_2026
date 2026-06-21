"use client";

import api from '@/lib/api';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import {
  BriefcaseIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import type { DashboardStats } from '@/types/dashboard';
import RecentActivity from '@/components/dashboard/RecentActivity';

export default function DashboardPage() {
  // Mock data for demo purposes
  const stats: DashboardStats = {
    activeServiceRequests: 12,
    serviceRequestsChange: 8,
    ongoingProjects: 5,
    projectsChange: 2,
    teamMembers: 15,
    teamMembersChange: 3,
    recentActivity: [
      {
        id: '1',
        type: 'SERVICE_REQUEST',
        action: 'New service request created',
        description: 'Web development project for client ABC Corp',
        timestamp: new Date().toISOString()
      },
      {
        id: '2',
        type: 'PROJECT',
        action: 'Project milestone completed',
        description: 'Phase 1 of mobile app development completed',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      }
    ]
  };

  const cards = [
    {
      name: 'Active Service Requests',
      value: stats?.activeServiceRequests || 0,
      change: stats?.serviceRequestsChange || 0,
      href: '/dashboard/service-requests',
      icon: ClipboardDocumentCheckIcon,
    },
    {
      name: 'Ongoing Projects',
      value: stats?.ongoingProjects || 0,
      change: stats?.projectsChange || 0,
      href: '/dashboard/projects',
      icon: BriefcaseIcon,
    },
    {
      name: 'Team Members',
      value: stats?.teamMembers || 0,
      change: stats?.teamMembersChange || 0,
      href: '/dashboard/team',
      icon: UserGroupIcon,
    },
  ];

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.name}
            className="overflow-hidden rounded-lg bg-white shadow"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <card.icon
                    className="h-6 w-6 text-gray-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="truncate text-sm font-medium text-gray-500">
                      {card.name}
                    </dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">
                        {card.value}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <Link
                  href={card.href}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  View all
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <div className="rounded-lg bg-white shadow">
          <div className="p-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Recent Activity
            </h3>
            <div className="mt-2">
              {stats?.recentActivity && stats.recentActivity.length > 0 ? (
                <RecentActivity activities={stats.recentActivity} />
              ) : (
                <p className="text-sm text-gray-500">
                  No recent activity to display.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
