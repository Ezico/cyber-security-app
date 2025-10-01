"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react"; // spinner
import { motion } from "framer-motion";

export default function AdminDashboardSkeleton() {
  return (
    <div className="p-6 space-y-8">
      {/* KPI Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg card-shadow p-6 animate-pulse"
          >
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-gray-200 w-12 h-12"></div>
              <div className="ml-4 flex-1">
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-6 bg-gray-300 rounded w-16"></div>
              </div>
            </div>
            <div className="mt-4 h-3 bg-gray-200 rounded w-32"></div>
          </div>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg card-shadow p-6 animate-pulse"
          >
            <div className="h-5 bg-gray-200 rounded w-40 mb-6"></div>
            <div className="h-64 bg-gray-100 rounded"></div>
          </div>
        ))}
      </div>

      {/* Assessments Chart Skeleton */}
      <div className="bg-white rounded-lg card-shadow p-6 animate-pulse">
        <div className="h-5 bg-gray-200 rounded w-60 mb-6"></div>
        <div className="h-80 bg-gray-100 rounded"></div>
      </div>
    </div>
  );
}
