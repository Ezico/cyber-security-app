import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Categories() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Cyber Career Paths Finder
          </h1>
          <p className="text-white text-center mt-2">
            Find Your Perfect Cybersecurity Career Path
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Cybersecurity Career Categories
            </h2>
            <p className="mt-4 text-gray-600">
              Cybersecurity offers diverse career paths that can be broadly
              categorized into technical and non-technical roles. Both are
              essential to a complete security strategy and offer rewarding
              careers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]">
                <CardTitle className="text-black font-bold">
                  Technical Roles
                </CardTitle>
                <CardDescription className="text-black font-bold">
                  Hands-on technical implementation and defense
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-600 mb-4">
                  Technical cybersecurity roles focus on implementing security
                  controls, monitoring systems, responding to incidents, and
                  finding vulnerabilities in software and networks.
                </p>
                <p className="text-gray-600 mb-4">
                  These roles typically require stronger technical skills and
                  often involve working directly with systems, code, and
                  security tools.
                </p>
                <div className="mt-6">
                  <Link href="/roles/technical">
                    <Button className="w-full text-white bg-[#0C1E56] hover:bg-[#0C1E56]/90">
                      Explore Technical Roles
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]">
                <CardTitle className="text-black font-bold">
                  Non-Technical Roles
                </CardTitle>
                <CardDescription className="text-black font-bold">
                  Policy, compliance, and management focused
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-gray-600 mb-4">
                  Non-technical cybersecurity roles focus on governance, risk
                  management, compliance, security awareness, and program
                  management.
                </p>
                <p className="text-gray-600 mb-4">
                  These roles leverage business acumen, communication skills,
                  and organizational understanding to build and manage security
                  programs.
                </p>
                <div className="mt-6">
                  <Link href="/roles/non-technical">
                    <Button className="w-full text-white bg-[#0C1E56] hover:bg-[#0C1E56]/90">
                      Explore Non-Technical Roles
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-black mb-4 font-bold">
              Not sure which category fits you best? Don't worry! Our assessment
              will help you find the perfect match.
            </p>
            <Link href="/assessment">
              <Button className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90 font-bold">
                Skip to Assessment
              </Button>
            </Link>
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
