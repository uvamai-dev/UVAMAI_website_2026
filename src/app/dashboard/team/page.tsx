"use client";

import TeamList from "@/components/dashboard/team/TeamList";

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
      <div className="py-4">
        <h1 className="text-2xl font-semibold text-gray-900">Team</h1>
      </div>
      <TeamList />
    </div>
  );
}