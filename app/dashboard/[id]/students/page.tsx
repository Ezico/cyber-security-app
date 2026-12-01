"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Search,
  Mail,
  Phone,
  CalendarDays,
  ClipboardList,
  Cpu,
  Palette,
  PhoneCall,
  X,
} from "lucide-react";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { useBrand, tint, onColor, initials } from "@/components/dashboard/brand";
import {
  Card,
  StatCard,
  Button,
  EmptyState,
  Pill,
  Skeleton,
  type Tone,
} from "@/components/dashboard/ui";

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

const scoreTone = (score: number): Tone =>
  score >= 80 ? "mint" : score >= 60 ? "sun" : "rose";

function Chips<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  const brand = useBrand();
  return (
    <div className="inline-flex rounded-2xl bg-slate-100 p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-xl px-3 py-1.5 text-sm font-semibold transition-all whitespace-nowrap ${
              active ? "shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
            style={
              active
                ? { background: brand.primary, color: onColor(brand.primary) }
                : undefined
            }
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export default function StudentsPage() {
  const brand = useBrand();
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<
    "all" | "technical" | "non-technical"
  >("all");
  const [scheduleCallFilter, setScheduleCallFilter] = useState<
    "all" | "scheduled" | "not-scheduled"
  >("all");
  const [company, setCompany] = useState<any>(null);
  const params = useParams();
  const slug = params.id as string;
  const supabase = createAdminClient();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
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

        const { data: assessments, error: assessmentsError } = await supabase
          .from("assessments")
          .select(
            "id, name, email, mobile_contact, recommended_role, role_category, match_score, created_at, completed_at, schedule_call, company_id"
          )
          .eq("company_id", companyData.id)
          .order("created_at", { ascending: false });

        if (assessmentsError) {
          console.error("Error fetching assessments:", assessmentsError);
          setLoading(false);
          return;
        }

        const studentsData: Student[] = assessments.map((a: any) => ({
          id: a.id,
          name: a.name || "Unknown student",
          email: a.email || "",
          mobile_contact: a.mobile_contact || "",
          recommended_role: a.recommended_role,
          role_category: a.role_category,
          match_score: a.match_score,
          created_at: a.created_at,
          completed_at: a.completed_at,
          schedule_call: a.schedule_call || false,
          company_id: a.company_id,
        }));

        setStudents(studentsData);
        setFilteredStudents(studentsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchData();
  }, [slug]);

  // Search + filters
  useEffect(() => {
    let results = students;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          (s.recommended_role || "").toLowerCase().includes(q) ||
          s.mobile_contact.includes(q)
      );
    }
    if (roleFilter !== "all") {
      results = results.filter((s) => s.role_category === roleFilter);
    }
    if (scheduleCallFilter !== "all") {
      const want = scheduleCallFilter === "scheduled";
      results = results.filter((s) => s.schedule_call === want);
    }
    setFilteredStudents(results);
  }, [searchQuery, roleFilter, scheduleCallFilter, students]);

  const clearFilters = () => {
    setSearchQuery("");
    setRoleFilter("all");
    setScheduleCallFilter("all");
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const totalStudents = students.length;
  const technicalStudents = students.filter(
    (s) => s.role_category === "technical"
  ).length;
  const nonTechnicalStudents = students.filter(
    (s) => s.role_category === "non-technical"
  ).length;
  const scheduledCalls = students.filter((s) => s.schedule_call).length;

  const RoleBadge = ({ category }: { category: string }) =>
    category === "technical" ? (
      <Pill tone="sky">
        <Cpu className="h-3 w-3" /> Technical
      </Pill>
    ) : (
      <Pill tone="lilac">
        <Palette className="h-3 w-3" /> Non-technical
      </Pill>
    );

  const CallBadge = ({ scheduled }: { scheduled: boolean }) =>
    scheduled ? (
      <Pill tone="peach">
        <PhoneCall className="h-3 w-3" /> Wants a call
      </Pill>
    ) : (
      <span className="text-xs font-medium text-slate-400">No call</span>
    );

  const Avatar = ({ name }: { name: string }) => (
    <div
      className="h-11 w-11 shrink-0 rounded-2xl grid place-items-center text-sm font-bold"
      style={{ background: tint(brand.primary, 0.12), color: brand.primary }}
    >
      {initials(name)}
    </div>
  );

  const Contact = ({ s }: { s: Student }) => (
    <div className="space-y-1 text-sm">
      {s.email ? (
        <a
          href={`mailto:${s.email}`}
          className="flex items-center gap-2 text-slate-700 hover:underline"
        >
          <Mail className="h-3.5 w-3.5 text-slate-400" /> {s.email}
        </a>
      ) : (
        <span className="flex items-center gap-2 text-slate-400">
          <Mail className="h-3.5 w-3.5" /> No email
        </span>
      )}
      {s.mobile_contact ? (
        <a
          href={`tel:${s.mobile_contact}`}
          className="flex items-center gap-2 text-slate-500 hover:underline"
        >
          <Phone className="h-3.5 w-3.5 text-slate-400" /> {s.mobile_contact}
        </a>
      ) : (
        <span className="flex items-center gap-2 text-slate-400">
          <Phone className="h-3.5 w-3.5" /> No phone
        </span>
      )}
    </div>
  );

  const filtersActive =
    !!searchQuery || roleFilter !== "all" || scheduleCallFilter !== "all";

  return (
    <div className="max-w-6xl mx-auto space-y-6 dash-enter">
      {/* Header */}
      <div>
        <h1 className="dash-display text-3xl font-extrabold text-slate-900 tracking-tight">
          Students 🎓
        </h1>
        <p className="text-slate-500 mt-1">
          Everyone who took the assessment through{" "}
          {company?.name || "your portal"}, and where they matched.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Assessments"
          value={totalStudents}
          icon={ClipboardList}
          tone="sky"
        />
        <StatCard
          label="Technical"
          value={technicalStudents}
          icon={Cpu}
          tone="mint"
        />
        <StatCard
          label="Non-technical"
          value={nonTechnicalStudents}
          icon={Palette}
          tone="lilac"
        />
        <StatCard
          label="Want a call"
          value={scheduledCalls}
          icon={PhoneCall}
          tone="peach"
        />
      </div>

      {/* Search + filters */}
      <Card className="p-4">
        <div className="flex flex-col xl:flex-row gap-3 xl:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, role or phone…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-2xl bg-slate-50 border border-transparent pl-11 pr-10 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 transition"
              style={{ ["--tw-ring-color" as any]: tint(brand.primary, 0.2) }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Chips
              value={roleFilter}
              onChange={setRoleFilter}
              options={[
                { value: "all", label: "All roles" },
                { value: "technical", label: "Technical" },
                { value: "non-technical", label: "Non-technical" },
              ]}
            />
            <Chips
              value={scheduleCallFilter}
              onChange={setScheduleCallFilter}
              options={[
                { value: "all", label: "All" },
                { value: "scheduled", label: "Wants a call" },
                { value: "not-scheduled", label: "No call" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-11 w-11" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : filteredStudents.length === 0 ? (
          students.length === 0 ? (
            <EmptyState
              emoji="🌱"
              title="No students yet"
              body="Once students complete the assessment from your portal link, they'll show up here."
            />
          ) : (
            <EmptyState
              emoji="🔍"
              title="No matches"
              body="Nobody fits those filters. Try a different search."
              action={
                <Button variant="soft" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          )
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Match</th>
                    <th className="px-6 py-4">Track</th>
                    <th className="px-6 py-4">Taken</th>
                    <th className="px-6 py-4">Call</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((s) => (
                    <tr
                      key={s.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={s.name} />
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">
                              {s.name}
                            </p>
                            <p className="text-sm text-slate-500 truncate">
                              {s.recommended_role}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Contact s={s} />
                      </td>
                      <td className="px-6 py-4">
                        <Pill tone={scoreTone(s.match_score)}>
                          {s.match_score}%
                        </Pill>
                      </td>
                      <td className="px-6 py-4">
                        <RoleBadge category={s.role_category} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays className="h-4 w-4 text-slate-400" />
                          {formatDate(s.created_at)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <CallBadge scheduled={s.schedule_call} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="md:hidden divide-y divide-slate-100">
              {filteredStudents.map((s) => (
                <li key={s.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar name={s.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">
                            {s.name}
                          </p>
                          <p className="text-sm text-slate-500 truncate">
                            {s.recommended_role}
                          </p>
                        </div>
                        <Pill tone={scoreTone(s.match_score)}>
                          {s.match_score}%
                        </Pill>
                      </div>
                      <div className="mt-3">
                        <Contact s={s} />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <RoleBadge category={s.role_category} />
                        <CallBadge scheduled={s.schedule_call} />
                        <span className="text-xs text-slate-400 ml-auto">
                          {formatDate(s.created_at)}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
              <span>
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {filteredStudents.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-800">
                  {students.length}
                </span>
              </span>
              {filtersActive && (
                <button
                  onClick={clearFilters}
                  className="font-semibold hover:underline"
                  style={{ color: brand.primary }}
                >
                  Clear filters
                </button>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
