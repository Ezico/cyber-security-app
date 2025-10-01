"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Briefcase,
  FileText,
  BarChart3,
  Settings,
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Assessment {
  id: string;
  created_at: string;
  email?: string;
  name?: string;
  recommended_role: string;
  role_category: string;
  match_score: number;
  completed_at?: string;
}

interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary_range?: string;
  created_at: string;
  status: string;
}

type Question = {
  id: string;
  section_id: string;
  question_text: string;
  options: { value: string; label: string }[];
};

type Section = {
  id: string;
  title: string;
  description: string;
  questions: Question[];
};
export default function AdminDashboard() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [stats, setStats] = useState({
    totalAssessments: 0,
    technicalMatches: 0,
    nonTechnicalMatches: 0,
    avgMatchScore: 0,
    totalJobPostings: 0,
    activeJobPostings: 0,
  });

  const [form, setForm] = useState({ title: "", description: "", id: "" });

  useEffect(() => {
    loadData();
  }, []);

  const fetchSections = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/sections");
    const data = await res.json();
    setSections(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = form.id ? "PUT" : "POST";
    const url = form.id
      ? `/api/admin/sections/${form.id}`
      : "/api/admin/sections";

    const res = await fetch(url, {
      method,
      body: JSON.stringify({
        title: form.title,
        description: form.description,
      }),
    });

    const data = await res.json();

    if (form.id) {
      // Update existing section in the list
      setSections((prev) => prev.map((s) => (s.id === form.id ? data : s)));
    } else {
      // Add new section to the list
      setSections((prev) => [...prev, data]);
    }

    setForm({ title: "", description: "", id: "" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this section?")) {
      await fetch(`/api/admin/sections/${id}`, { method: "DELETE" });
      fetchSections();
    }
  };

  const handleEdit = (section: Section) => {
    setForm(section);
  };

  const loadData = async () => {
    setLoading(true);

    try {
      // ---------- 1. fetch assessments from our local API ----------
      const res = await fetch("/api/assessments");
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const assessmentData: Assessment[] = await res.json();

      setAssessments(assessmentData);

      const total = assessmentData.length;
      const technical = assessmentData.filter(
        (a) => a.role_category === "technical"
      ).length;
      const nonTechnical = total - technical;
      const avgScore =
        total > 0
          ? Math.round(
              assessmentData.reduce((s, a) => s + a.match_score, 0) / total
            )
          : 0;

      setStats((prev) => ({
        ...prev,
        totalAssessments: total,
        technicalMatches: technical,
        nonTechnicalMatches: nonTechnical,
        avgMatchScore: avgScore,
      }));

      // ---------- 2. (mock) job postings ----------
      // Load job postings (mock data for now)
      const mockJobPostings: JobPosting[] = [
        {
          id: "1",
          title: "SOC Analyst I",
          company: "CyberSecure Corp",
          location: "Remote",
          type: "Full-time",
          category: "technical",
          salary_range: "$55,000 - $70,000",
          created_at: new Date().toISOString(),
          status: "active",
        },
        {
          id: "2",
          title: "GRC Specialist",
          company: "Compliance Solutions Inc",
          location: "New York, NY",
          type: "Full-time",
          category: "non-technical",
          salary_range: "$65,000 - $85,000",
          created_at: new Date().toISOString(),
          status: "active",
        },
        {
          id: "3",
          title: "Penetration Tester",
          company: "RedTeam Security",
          location: "Austin, TX",
          type: "Contract",
          category: "technical",
          salary_range: "$80,000 - $120,000",
          created_at: new Date().toISOString(),
          status: "draft",
        },
      ];

      setJobPostings(mockJobPostings);
      setStats((prev) => ({
        ...prev,
        totalJobPostings: mockJobPostings.length,
        activeJobPostings: mockJobPostings.filter((j) => j.status === "active")
          .length,
      }));
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAssessments = assessments.filter((assessment) => {
    const matchesSearch =
      !searchTerm ||
      assessment.recommended_role
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      assessment.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assessment.name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterCategory === "all" || assessment.role_category === filterCategory;

    return matchesSearch && matchesFilter;
  });

  const filteredJobPostings = jobPostings.filter((job) => {
    const matchesSearch =
      !searchTerm ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterCategory === "all" || job.category === filterCategory;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
              Admin Dashboard
            </h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg text-gray-600">
              Loading dashboard data...
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Admin Dashboard
            </h1>
            <Link href="/">
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Back to Site
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Assessments
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAssessments}</div>
              <p className="text-xs text-muted-foreground">
                {stats.technicalMatches} technical, {stats.nonTechnicalMatches}{" "}
                non-technical
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avg Match Score
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.avgMatchScore}%</div>
              <p className="text-xs text-muted-foreground">
                Average assessment match score
              </p>
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Job Postings
              </CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalJobPostings}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeJobPostings} active postings
              </p>
            </CardContent>
          </Card> */}

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                System Status
              </CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Online</div>
              <p className="text-xs text-muted-foreground">
                All systems operational
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="assessments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="assessments">Assessments</TabsTrigger>
            {/* <TabsTrigger value="jobs">Job Postings</TabsTrigger> */}
            {/* <TabsTrigger value="content">Assessment Content</TabsTrigger> */}
            {/* <TabsTrigger value="settings">Settings</TabsTrigger> */}
          </TabsList>

          {/* Assessments Tab */}
          <TabsContent value="assessments" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Assessment Results</CardTitle>
                    <CardDescription>
                      View and manage user assessment data
                    </CardDescription>
                  </div>
                  <Button onClick={loadData} variant="outline">
                    Refresh Data
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, email, or role..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select
                    value={filterCategory}
                    onValueChange={setFilterCategory}
                  >
                    <SelectTrigger className="w-full sm:w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="non-technical">
                        Non-Technical
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Assessments Table */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4 font-medium">User</th>
                        <th className="text-left p-4 font-medium">
                          Recommended Role
                        </th>
                        <th className="text-left p-4 font-medium">Category</th>
                        <th className="text-left p-4 font-medium">
                          Match Score
                        </th>
                        <th className="text-left p-4 font-medium">Phone</th>
                        <th className="text-left p-4 font-medium">
                          Career duration
                        </th>
                        <th className="text-left p-4 font-medium">
                          Call ready
                        </th>
                        <th className="text-left p-4 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAssessments.map((assessment) => (
                        <tr
                          key={assessment.id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-4">
                            <div>
                              <div className="font-medium">
                                {assessment.name || "Anonymous"}
                              </div>
                              <div className="text-sm text-gray-500">
                                {assessment.email || "No email provided"}
                              </div>
                            </div>
                          </td>
                          <td className="p-4">{assessment.recommended_role}</td>
                          <td className="p-4">
                            <Badge
                              variant={
                                assessment.role_category === "technical"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {assessment.role_category}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center">
                              <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                <div
                                  className="bg-[#0C1E56] h-2 rounded-full"
                                  style={{
                                    width: `${assessment.match_score}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm font-medium">
                                {assessment.match_score}%
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-gray-500">
                            {assessment?.mobile_contact}
                          </td>
                          <td className="p-4 text-sm text-gray-500">
                            {assessment?.career_interest_duration}
                          </td>
                          <td className="p-4 text-sm text-gray-500">
                            {assessment?.schedule_call ? "Yes" : "No"}
                          </td>
                          <td className="p-4 text-sm text-gray-500">
                            {new Date(
                              assessment.created_at
                            ).toLocaleDateString()}
                          </td>
                          {/* <td className="p-4">
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td> */}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredAssessments.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No assessments found matching your criteria.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Job Postings Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Job Postings</CardTitle>
                    <CardDescription>
                      Manage cybersecurity job opportunities
                    </CardDescription>
                  </div>
                  <Link href="/admin/jobs/new">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Job Posting
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by title or company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select
                    value={filterCategory}
                    onValueChange={setFilterCategory}
                  >
                    <SelectTrigger className="w-full sm:w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="non-technical">
                        Non-Technical
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Job Postings Grid */}
                <div className="grid gap-4">
                  {filteredJobPostings.map((job) => (
                    <Card
                      key={job.id}
                      className="hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">
                                {job.title}
                              </h3>
                              <Badge
                                variant={
                                  job.status === "active"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {job.status}
                              </Badge>
                              <Badge
                                variant={
                                  job.category === "technical"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {job.category}
                              </Badge>
                            </div>
                            <div className="text-gray-600 mb-2">
                              <span className="font-medium">{job.company}</span>{" "}
                              • {job.location}
                            </div>
                            <div className="text-sm text-gray-500 mb-2">
                              {job.type} • {job.salary_range}
                            </div>
                            <div className="text-xs text-gray-400">
                              Posted{" "}
                              {new Date(job.created_at).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex gap-2 ml-4">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Link href={`/admin/jobs/${job.id}/edit`}>
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700 bg-transparent"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredJobPostings.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No job postings found matching your criteria.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Management Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="max-w-2xl mx-auto p-6">
              <h1 className="text-2xl font-bold mb-4">
                Manage Assessment Sections
              </h1>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-white p-4 rounded shadow mb-8"
              >
                <Input
                  placeholder="Section Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <Textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
                <Button type="submit">
                  {form.id ? "Update" : "Create"} Section
                </Button>
                {form.id && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      setForm({ title: "", description: "", id: "" })
                    }
                  >
                    Cancel Edit
                  </Button>
                )}
              </form>

              {loading ? (
                <p>Loading...</p>
              ) : (
                <ul className="space-y-4">
                  {sections.map((section) => (
                    <li
                      key={section.id}
                      className="bg-gray-100 p-4 rounded shadow flex justify-between items-start"
                    >
                      <div>
                        <h2 className="text-lg font-semibold">
                          {section.title}
                        </h2>
                        <p className="text-gray-700 text-sm">
                          {section.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(section)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(section.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>System Settings</CardTitle>
                  <CardDescription>
                    Configure application settings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Assessment Scoring Algorithm</span>
                      <Button size="sm" variant="outline">
                        Configure
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Email Notifications</span>
                      <Button size="sm" variant="outline">
                        Settings
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Database Backup</span>
                      <Button size="sm" variant="outline">
                        Schedule
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>
                    Manage admin users and permissions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full bg-transparent" variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Manage Admin Users
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Role Permissions
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Admin User
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>
                    View detailed analytics and reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full bg-transparent" variant="outline">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Assessment Analytics
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      User Engagement
                    </Button>
                    <Button className="w-full bg-transparent" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Export Reports
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Integration</CardTitle>
                  <CardDescription>
                    Manage external integrations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Supabase Connection</span>
                      <Badge variant="default">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Email Service</span>
                      <Badge variant="secondary">Not Configured</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Analytics Service</span>
                      <Badge variant="secondary">Not Configured</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="bg-[#0C1E56] py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Admin
          Dashboard
        </div>
      </footer>
    </div>
  );
}
