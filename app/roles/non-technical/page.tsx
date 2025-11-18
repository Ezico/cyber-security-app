import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  ClipboardCheck,
  BookOpen,
  Users,
  LineChart,
  MessageSquare,
  FileText,
} from "lucide-react";
import CallUsButton from "@/components/CallUsButton";

export default function NonTechnicalRoles() {
  const roles = [
    {
      title: "Governance, Risk, and Compliance (GRC) Specialist",
      icon: <ClipboardCheck className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Ensure the organization follows security policies, regulations, and industry standards.",
      jobTitles: [
        "GRC Analyst",
        "Compliance Specialist",
        "Risk Analyst",
        "Security Auditor",
      ],
      keySkills: [
        "Regulatory knowledge",
        "Policy development",
        "Risk assessment",
        "Audit processes",
      ],
    },
    {
      title: "Security Awareness Trainer",
      icon: <BookOpen className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Educate employees about security best practices and build a security-conscious culture.",
      jobTitles: [
        "Security Awareness Manager",
        "Training Specialist",
        "Security Educator",
        "Phishing Simulation Specialist",
      ],
      keySkills: [
        "Training development",
        "Communication",
        "Behavior change",
        "Program management",
      ],
    },
    {
      title: "Cybersecurity Project Manager",
      icon: <LineChart className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Coordinate security initiatives, manage resources, and ensure project success.",
      jobTitles: [
        "Security Project Manager",
        "Program Manager",
        "Security Implementation Lead",
      ],
      keySkills: [
        "Project management",
        "Stakeholder management",
        "Resource planning",
        "Risk management",
      ],
    },
    {
      title: "Security Sales Engineer",
      icon: <MessageSquare className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Explain technical security solutions to potential clients and support the sales process.",
      jobTitles: [
        "Security Solutions Consultant",
        "Pre-Sales Engineer",
        "Security Advisor",
      ],
      keySkills: [
        "Technical communication",
        "Presentation skills",
        "Solution design",
        "Customer relationship",
      ],
    },
    {
      title: "Privacy Officer",
      icon: <FileText className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Ensure the organization handles personal data properly and complies with privacy laws.",
      jobTitles: [
        "Data Protection Officer",
        "Privacy Manager",
        "GDPR Specialist",
        "Privacy Compliance Manager",
      ],
      keySkills: [
        "Privacy regulations",
        "Data mapping",
        "Impact assessments",
        "Privacy by design",
      ],
    },
    {
      title: "Security Program Manager",
      icon: <Users className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Develop and oversee the organization's overall security strategy and programs.",
      jobTitles: [
        "Security Director",
        "CISO",
        "Security Manager",
        "Security Program Lead",
      ],
      keySkills: [
        "Leadership",
        "Strategy development",
        "Budget management",
        "Executive communication",
      ],
    },
    {
      title: "Cybersecurity Policy Analyst",
      icon: <ClipboardCheck className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Develop security policies and procedures that align with business objectives and regulations.",
      jobTitles: [
        "Policy Analyst",
        "Security Documentation Specialist",
        "Governance Analyst",
      ],
      keySkills: [
        "Policy writing",
        "Research",
        "Regulatory analysis",
        "Documentation",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Cyber Career Paths Finder
          </h1>
          <p className="text-white text-center mt-2">
            Non-Technical Cybersecurity Roles
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/categories"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Categories
          </Link>

          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Non-Technical Cybersecurity Roles
            </h2>
            <p className="mt-4 text-gray-600">
              Non-technical roles in cybersecurity focus on policies, processes,
              and people rather than hands-on technical work. These positions
              leverage business skills, communication abilities, and
              organizational understanding.
            </p>
          </div>

          <div className="grid gap-6">
            {roles.map((role, index) => (
              <Card key={index} className="shadow-md">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    {role.icon}
                    <CardTitle>{role.title}</CardTitle>
                  </div>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-700">
                        Common Job Titles:
                      </h4>
                      <p className="text-gray-600">
                        {role.jobTitles.join(", ")}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700">Key Skills:</h4>
                      <p className="text-gray-600">
                        {role.keySkills.join(", ")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Ready to find out which non-technical role might be the best fit
              for you?
            </p>
            <div className="flex flex-col m-auto justify-center sm:flex-row gap-4">
              <Link href="/assessment">
                <Button className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90">
                  Take the Assessment
                </Button>
              </Link>
              <CallUsButton
                title={"Need help? give us a call"}
                link={"https://cybercareerpaths.as.me/"}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
