"use client";

import {
  Calendar,
  Clipboard,
  CreditCardIcon,
  Edit,
  EllipsisIcon,
  GraduationCapIcon,
  Hourglass,
  PauseCircle,
  SearchIcon,
  Trash2,
  UserCog,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/admin/companies");
        const data = await res.json();
        setCompanies(data.companies || []);
      } catch (err) {
        console.error("Failed to fetch companies:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  return (
    <div>
      <main className="p-6">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg card-shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="text-gray-400" />
              </div>
              <input
                type="text"
                id="search"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search companies..."
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                id="status-filter"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="trial">Trial</option>
                <option value="expired">Expired</option>
              </select>

              <select
                id="plan-filter"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="all">All Plans</option>
                <option value="free">Free</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <CompanyCardSkeleton key={idx} />
              ))
            : companies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
        </div>
      </main>
    </div>
  );
}

function CompanyCardSkeleton() {
  return (
    <div className="bg-white rounded-lg card-shadow overflow-hidden p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-lg bg-gray-200" />
          <div className="ml-4 space-y-2">
            <div className="h-4 w-32 bg-gray-200 rounded" />
            <div className="h-3 w-20 bg-gray-200 rounded" />
          </div>
        </div>
        <div className="h-5 w-5 bg-gray-200 rounded" />
      </div>
      <div className="space-y-3 mt-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-3 w-full bg-gray-200 rounded" />
        ))}
      </div>
      <div className="border-t border-gray-200 px-6 py-4 mt-4 flex justify-between">
        <div className="h-4 w-12 bg-gray-200 rounded" />
        <div className="h-4 w-12 bg-gray-200 rounded" />
        <div className="h-4 w-12 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function CompanyCard({ company }: { company: any }) {
  return (
    <div className="bg-white rounded-lg card-shadow overflow-hidden">
      <div className="p-6">
        {/* Top Section */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div
              className={`w-12 h-12 rounded-lg ${company.color} flex items-center justify-center text-white font-bold text-lg`}
            >
              {company.initials}
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-900">{company.name}</h3>
              <span className={`status-badge status-${company.status}`}>
                {company.status}
              </span>
            </div>
          </div>
          <button className="text-gray-500 hover:text-gray-700">
            <EllipsisIcon />
          </button>
        </div>

        {/* Details */}
        <div className="space-y-3 mt-6 text-sm text-gray-600">
          <div className="flex items-center">
            <Calendar className="w-5 text-gray-400" />
            <span className="ml-2">Joined: {company.joined}</span>
          </div>
          <div className="flex items-center">
            <Users className="w-5 text-gray-400" />
            <span className="ml-2">Users: {company.users}</span>
          </div>
          <div className="flex items-center">
            <GraduationCapIcon className=" text-gray-400" />
            <span className="ml-2">Students: {company.students}</span>
          </div>
          <div className="flex items-center">
            <Clipboard className=" text-gray-400" />
            <span className="ml-2">Assessments: {company.assessments}</span>
          </div>
          <div className="flex items-center">
            <CreditCardIcon className="text-gray-400" />
            <span className="ml-2">Plan: {company.plan}</span>
          </div>
          <div className="flex items-center">
            <Hourglass className="text-gray-400" />
            <span className="ml-2">Expires: {company.expiry}</span>
          </div>
          <div className="flex items-center">
            <UserCog className="text-gray-400" />
            <span className="ml-2">Admin: {company.admin}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-between">
        <button className="text-blue-600 hover:text-blue-800 flex items-center">
          <i className="fas fa-edit mr-1"></i>
          <Edit /> Edit
        </button>
        <button className="text-yellow-600 hover:text-yellow-800 flex items-center">
          <PauseCircle /> Suspend
        </button>
        <button className="text-red-600 hover:text-red-800 flex items-center">
          <Trash2 /> Delete
        </button>
      </div>
    </div>
  );
}
