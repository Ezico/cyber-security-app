"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  FaSearch,
  FaUserPlus,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaUser,
  FaEllipsisV,
  FaChartLine,
  FaBriefcase,
  FaClipboardCheck,
} from "react-icons/fa";
import { createAdminClient } from "@/utils/supabaseAdmin";

interface Student {
  id: string;
  name: string;
  email: string;
  mobile_contact: string;
  recommended_role: string;
  role_category: "technical" | "non-technical";
  match_score: number;
  created_at: string;
  completed_at: string | null;
  schedule_call: boolean;
  company_id: string | null;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [scheduleCallFilter, setScheduleCallFilter] = useState<string>("all");
  const [company, setCompany] = useState<any>(null);
  const params = useParams();
  const slug = params.id as string;
  const supabase = createAdminClient();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Step 1: Get company by slug
        const { data: companyData, error: companyError } = await supabase
          .from("companies")
          .select("id, name, slug")
          .eq("slug", slug)
          .single();

        if (companyError) {
          console.error("Error fetching company:", companyError);
          setLoading(false);
          return;
        }

        setCompany(companyData);

        // Step 2: Get assessments for this company
        const { data: assessments, error: assessmentsError } = await supabase
          .from("assessments")
          .select(
            `
            id,
            name,
            email,
            mobile_contact,
            recommended_role,
            role_category,
            match_score,
            created_at,
            completed_at,
            schedule_call,
            company_id
          `
          )
          .eq("company_id", companyData.id)
          .order("created_at", { ascending: false });

        if (assessmentsError) {
          console.error("Error fetching assessments:", assessmentsError);
          setLoading(false);
          return;
        }

        // Transform assessments to Student format
        const studentsData: Student[] = assessments.map((assessment) => ({
          id: assessment.id,
          name: assessment.name || "Unknown Student",
          email: assessment.email || "No email",
          mobile_contact: assessment.mobile_contact || "No phone",
          recommended_role: assessment.recommended_role,
          role_category: assessment.role_category,
          match_score: assessment.match_score,
          created_at: assessment.created_at,
          completed_at: assessment.completed_at,
          schedule_call: assessment.schedule_call || false,
          company_id: assessment.company_id,
        }));

        setStudents(studentsData);

        setFilteredStudents(studentsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchData();
    }
  }, [slug]);

  // Filter students based on search and filters
  useEffect(() => {
    let results = students;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (student) =>
          student.name.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          student.recommended_role.toLowerCase().includes(query) ||
          student.mobile_contact.includes(query)
      );
    }

    if (roleFilter !== "all") {
      results = results.filter(
        (student) => student.role_category === roleFilter
      );
    }

    if (scheduleCallFilter !== "all") {
      const scheduleCallValue = scheduleCallFilter === "scheduled";
      results = results.filter(
        (student) => student.schedule_call === scheduleCallValue
      );
    }

    setFilteredStudents(results);
  }, [searchQuery, roleFilter, scheduleCallFilter, students]);

  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getRoleCategoryBadge = (category: string) => {
    const isTechnical = category === "technical";
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          isTechnical
            ? "bg-blue-100 text-blue-800"
            : "bg-purple-100 text-purple-800"
        }`}
      >
        {isTechnical ? "Technical" : "Non-Technical"}
      </span>
    );
  };

  const getScheduleCallBadge = (scheduled: boolean) => {
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          scheduled
            ? "bg-orange-100 text-orange-800"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {scheduled ? "Call Scheduled" : "No Call"}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Calculate statistics
  const totalStudents = students.length;
  const technicalStudents = students.filter(
    (s) => s.role_category === "technical"
  ).length;
  const nonTechnicalStudents = students.filter(
    (s) => s.role_category === "non-technical"
  ).length;
  const scheduledCalls = students.filter((s) => s.schedule_call).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Student Assessments
          </h1>
          <p className="text-gray-600">
            View and manage all student assessment results for{" "}
            {company?.name || "your company"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center">
              <div className="rounded-lg bg-blue-100 p-3">
                <FaUser className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total Assessments
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center">
              <div className="rounded-lg bg-green-100 p-3">
                <FaBriefcase className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Technical Roles
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {technicalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center">
              <div className="rounded-lg bg-purple-100 p-3">
                <FaBriefcase className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Non-Technical
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {nonTechnicalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center">
              <div className="rounded-lg bg-orange-100 p-3">
                <FaClipboardCheck className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Call Scheduled
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {scheduledCalls}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search students by name, email, role, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
              >
                <option value="all">All Roles</option>
                <option value="technical">Technical</option>
                <option value="non-technical">Non-Technical</option>
              </select>

              <select
                value={scheduleCallFilter}
                onChange={(e) => setScheduleCallFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
              >
                <option value="all">All Calls</option>
                <option value="scheduled">Call Scheduled</option>
                <option value="not-scheduled">No Call</option>
              </select>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role Type
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Enrolled At
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Call Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loading ? (
                  // Skeleton Loaders
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
                          <div className="ml-4">
                            <div className="h-4 bg-gray-200 rounded w-32 animate-pulse mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-24 animate-pulse"></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-40 animate-pulse mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-32 animate-pulse"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-6 bg-gray-200 rounded w-16 animate-pulse"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-6 bg-gray-200 rounded w-24 animate-pulse"></div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                      </td>
                    </tr>
                  ))
                ) : filteredStudents.length === 0 ? (
                  // Empty State
                  <tr>
                    <td colSpan={8} className="px-6 py-24 text-center">
                      {students.length === 0 ? (
                        <div className="text-center">
                          <FaUser className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-4 text-lg font-medium text-gray-900">
                            No students available
                          </h3>
                          <p className="mt-2 text-gray-500">
                            No students have completed assessments for your
                            company yet. Share your portal link to get started.
                          </p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <FaSearch className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-4 text-lg font-medium text-gray-900">
                            No students found
                          </h3>
                          <p className="mt-2 text-gray-500">
                            No students match your search criteria. Try
                            adjusting your search or filters.
                          </p>
                          <button
                            onClick={() => {
                              setSearchQuery("");
                              setRoleFilter("all");
                              setScheduleCallFilter("all");
                            }}
                            className="mt-4 px-4 py-2 text-blue-800 border border-blue-800 rounded-lg hover:bg-blue-50 transition-colors"
                          >
                            Clear filters
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ) : (
                  // Student Rows
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-800 font-medium text-sm">
                              {getInitials(student.name)}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {student.name}
                            </div>
                            {/* <div className="text-sm text-gray-500">
                              ID: {student.id}
                            </div> */}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center">
                          <FaEnvelope className="h-4 w-4 text-gray-400 mr-2" />
                          {student.email}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center mt-1">
                          <FaPhone className="h-3 w-3 text-gray-400 mr-2" />
                          {student.mobile_contact}
                        </div>
                      </td>
                      {/* <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {student.recommended_role}
                        </div>
                      </td> */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getMatchScoreColor(
                            student.match_score
                          )}`}
                        >
                          <FaChartLine className="h-3 w-3 mr-1" />
                          {student.match_score}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getRoleCategoryBadge(student.role_category)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <FaCalendar className="h-4 w-4 text-gray-400 mr-2" />
                          {formatDate(student.created_at)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getScheduleCallBadge(student.schedule_call)}
                      </td>
                      {/* <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100">
                          <FaEllipsisV className="h-4 w-4" />
                        </button>
                      </td> */}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!loading && filteredStudents.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to{" "}
                  <span className="font-medium">{filteredStudents.length}</span>{" "}
                  of <span className="font-medium">{students.length}</span>{" "}
                  results
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Previous
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
