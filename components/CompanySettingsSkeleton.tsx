import React from "react";

const CompanySettingsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulse">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header Skeleton */}
        <div className="mb-8">
          <div className="h-8 bg-gray-300 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>

        {/* Progress Bar Skeleton */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex justify-between mb-2">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gray-300 h-2 rounded-full w-2/5"></div>
          </div>
          <div className="h-3 bg-gray-200 rounded w-48 mt-2"></div>
        </div>

        {/* Tab Navigation Skeleton */}
        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="flex border-b">
            {[1, 2, 3, 4].map((tab) => (
              <div key={tab} className="px-6 py-4">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            ))}
          </div>

          {/* Tab Content Skeleton */}
          <div className="p-6">
            {/* Profile Tab Skeleton */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                    <div className="space-y-4">
                      {[1, 2, 3, 4].map((field) => (
                        <div key={field}>
                          <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                          <div className="h-10 bg-gray-100 rounded w-full"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                    <div className="space-y-4">
                      {/* Logo Upload Skeleton */}
                      <div>
                        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                          <div>
                            <div className="h-10 bg-gray-200 rounded w-32"></div>
                            <div className="h-3 bg-gray-200 rounded w-24 mt-1"></div>
                          </div>
                        </div>
                      </div>

                      {/* Brand Colors Skeleton */}
                      <div className="grid grid-cols-2 gap-4">
                        {[1, 2].map((color) => (
                          <div key={color}>
                            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-gray-200 rounded"></div>
                              <div className="h-10 bg-gray-100 rounded flex-1"></div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Contact Info Skeleton */}
                      {[1, 2].map((field) => (
                        <div key={field}>
                          <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                          <div className="h-10 bg-gray-100 rounded w-full"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button Skeleton */}
              <div className="flex justify-end pt-4 border-t">
                <div className="h-10 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Alternative: Simplified version for different loading states
export const CompactSettingsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulse">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="h-8 bg-gray-300 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="space-y-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                    <div className="h-4 bg-gray-200 rounded flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="h-6 bg-gray-200 rounded w-48 mb-6"></div>

              {/* Form Fields */}
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((field) => (
                  <div key={field}>
                    <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                    <div className="h-10 bg-gray-100 rounded w-full"></div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-6 pt-4 border-t">
                <div className="h-10 bg-gray-200 rounded w-24"></div>
                <div className="h-10 bg-gray-200 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tab-specific skeleton loaders
export const ProfileTabSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        {[1, 2, 3, 4].map((field) => (
          <div key={field}>
            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-10 bg-gray-100 rounded w-full"></div>
          </div>
        ))}
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((field) => (
          <div key={field}>
            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-10 bg-gray-100 rounded w-full"></div>
          </div>
        ))}
      </div>
    </div>
    <div className="h-10 bg-gray-200 rounded w-32 ml-auto"></div>
  </div>
);

export const TeamTabSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div>
      <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="bg-gray-100 p-4 rounded-lg">
        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-48"></div>
      </div>
    </div>
    <div>
      <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="space-y-3">
        {[1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex items-center space-x-4 p-3 border rounded-lg"
          >
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="h-8 bg-gray-200 rounded w-20"></div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SubscriptionTabSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gray-100 p-4 rounded-lg">
        <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
      <div className="bg-gray-100 p-4 rounded-lg">
        <div className="h-6 bg-gray-200 rounded w-40 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-32 mb-4"></div>
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
    <div>
      <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4, 5, 6].map((field) => (
          <div key={field} className="h-10 bg-gray-100 rounded"></div>
        ))}
      </div>
    </div>
  </div>
);

export default CompanySettingsSkeleton;
