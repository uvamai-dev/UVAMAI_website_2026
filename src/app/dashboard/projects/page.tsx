"use client";

import ProjectList from "@/components/dashboard/projects/ProjectList";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
      <div className="py-4">
        <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
      </div>
      <ProjectList />
    </div>
  );
}