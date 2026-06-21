"use client";

import ServiceRequestList from "@/components/dashboard/service-requests/ServiceRequestList";

export default function ServiceRequestsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
      <div className="py-4">
        <h1 className="text-2xl font-semibold text-gray-900">Service Requests</h1>
      </div>
      <ServiceRequestList />
    </div>
  );
}