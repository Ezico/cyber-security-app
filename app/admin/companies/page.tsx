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
import Link from "next/link";
import { useEffect, useState } from "react";

interface Company {
  id: string;
  name: string;
  initials: string;
  color: string;
  status: "active" | "suspended" | "trial" | "expired";
  joined: string;
  users: number;
  students: number;
  assessments: number;
  plan: "Free" | "Pro" | "Enterprise";
  expiry: string;
  admin: string;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filtered, setFiltered] = useState<Company[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [page, setPage] = useState(1);
  const pageSize = 12;

  useEffect(() => {
    async function fetchCompanies() {
      try {
        setLoading(true);
        const res = await fetch("/api/admin/companies");
        const data = await res.json();
        if (data.companies) {
          setCompanies(data.companies);
          setFiltered(data.companies);
        }
      } catch (err) {
        console.error("Error fetching companies:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCompanies();
  }, []);

  // Apply search + filters
  useEffect(() => {
    let results = [...companies];

    if (search) {
      results = results.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      results = results.filter((c) => c.status === statusFilter);
    }

    if (planFilter !== "all") {
      results = results.filter(
        (c) => c.plan.toLowerCase() === planFilter.toLowerCase()
      );
    }

    setFiltered(results);
    setPage(1); // reset to first page when filtering
  }, [search, statusFilter, planFilter, companies]);

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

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

  return (
    <div>
      <main className="p-6">
        {/* Filters and Search */}
        <div className="bg-white rounded-lg card-shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className=" text-gray-400" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search companies..."
              />
            </div>
          </div>
        </div>

        {/* Company Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            // show this component 6 times
            <>
              {Array.from({ length: 6 }).map((_, i) => (
                <CompanyCardSkeleton />
              ))}
            </>
          ) : (
            <>
              {paginated.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}

              {paginated.length === 0 && (
                <p className="col-span-full text-center text-gray-500">
                  No companies found.
                </p>
              )}
            </>
          )}
        </div>

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing{" "}
              <span className="font-medium">{(page - 1) * pageSize + 1}</span>{" "}
              to{" "}
              <span className="font-medium">
                {Math.min(page * pageSize, filtered.length)}
              </span>{" "}
              of <span className="font-medium">{filtered.length}</span>{" "}
              companies
            </div>
            <div className="flex space-x-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 rounded-md ${
                    page === i + 1
                      ? "bg-primary text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function CompanyCard({ company }: { company: Company }) {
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
        <Link href={`/admin/companies/${company.id}/edit`}>
          <button className="text-blue-600 hover:text-blue-800 flex items-center">
            <Edit className="w-4" /> Edit
          </button>
        </Link>
      </div>
    </div>
  );
}
