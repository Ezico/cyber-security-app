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
  Shield,
  Terminal,
  Wifi,
  Database,
  Code,
  Search,
} from "lucide-react";
import CallUsButton from "@/components/CallUsButton";

export default function TechnicalRoles() {
  const roles = [
    {
      title: "Security Operations Center (SOC) Analyst",
      icon: <Shield className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Monitor security alerts and respond to security incidents in real-time.",
      jobTitles: [
        "SOC Analyst",
        "Security Analyst",
        "Incident Responder",
        "Threat Hunter",
      ],
      keySkills: [
        "Security monitoring",
        "Incident response",
        "Log analysis",
        "SIEM tools",
      ],
    },
    {
      title: "Penetration Tester",
      icon: <Terminal className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Simulate cyber attacks to identify vulnerabilities before malicious hackers do.",
      jobTitles: [
        "Penetration Tester",
        "Ethical Hacker",
        "Red Team Member",
        "Security Consultant",
      ],
      keySkills: [
        "Ethical hacking",
        "Vulnerability assessment",
        "Exploitation techniques",
        "Report writing",
      ],
    },
    {
      title: "Network Security Engineer",
      icon: <Wifi className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Design and implement secure network architectures and security controls.",
      jobTitles: [
        "Network Security Engineer",
        "Security Engineer",
        "Network Defender",
        "Firewall Administrator",
      ],
      keySkills: [
        "Network protocols",
        "Firewall configuration",
        "VPN setup",
        "Security architecture",
      ],
    },
    {
      title: "Security Engineer",
      icon: <Shield className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Build and maintain security systems to protect digital assets and infrastructure.",
      jobTitles: [
        "Security Engineer",
        "Information Security Engineer",
        "Security Architect",
        "Cloud Security Engineer",
      ],
      keySkills: [
        "Security tools",
        "System hardening",
        "Cloud security",
        "Automation",
      ],
    },
    {
      title: "Application Security Specialist",
      icon: <Code className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Ensure software applications are secure by design and implementation.",
      jobTitles: [
        "AppSec Engineer",
        "Secure Code Reviewer",
        "DevSecOps Engineer",
        "Security Developer",
      ],
      keySkills: [
        "Secure coding",
        "Code review",
        "SAST/DAST tools",
        "DevSecOps practices",
      ],
    },
    {
      title: "Digital Forensics Analyst",
      icon: <Search className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Investigate security breaches and recover evidence for legal proceedings.",
      jobTitles: [
        "Forensic Analyst",
        "Cyber Investigator",
        "eDiscovery Specialist",
        "Incident Investigator",
      ],
      keySkills: [
        "Digital evidence collection",
        "Chain of custody",
        "Forensic tools",
        "Malware analysis",
      ],
    },
    {
      title: "Cloud Security Specialist",
      icon: <Database className="h-6 w-6 text-[#0C1E56]" />,
      description:
        "Secure cloud environments and ensure proper configuration of cloud services.",
      jobTitles: [
        "Cloud Security Engineer",
        "AWS/Azure Security Specialist",
        "Cloud Compliance Analyst",
      ],
      keySkills: [
        "Cloud platforms (AWS/Azure/GCP)",
        "IaC security",
        "Container security",
        "Cloud compliance",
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
            Technical Cybersecurity Roles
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
              Technical Cybersecurity Roles
            </h2>
            <p className="mt-4 text-gray-600">
              Technical roles in cybersecurity involve hands-on work with
              systems, networks, and applications. These positions require
              technical skills and often involve direct interaction with
              security tools and technologies.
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
              Ready to find out which technical role might be the best fit for
              you?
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
