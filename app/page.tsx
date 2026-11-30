import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CallUsButton from "@/components/CallUsButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat min-h-[70vh] flex items-center"
        style={{
          backgroundImage: "url('/images/cyber-woman-professional.png')",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1E56]/95 via-[#0C1E56]/85 to-[#9FB8CF]/75"></div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Find Your Path in Cybersecurity
                </h1>
                <p className="text-xl md:text-2xl mb-8 font-light leading-relaxed">
                  Discover your perfect cybersecurity role with our AI-powered
                  assessment
                </p>
                <p className="text-lg mb-10 opacity-90 leading-relaxed">
                  Whether you're starting your career or looking to transition,
                  we match you with roles that fit your skills, personality, and
                  goals.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/categories">
                    <Button
                      size="lg"
                      className="bg-[#9FB8CF] w-full hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
                    >
                      Start Free Assessment
                    </Button>
                  </Link>
                  <CallUsButton
                    className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-xl"
                    title={"Talk to an Expert"}
                    link={"https://cybercareerpaths.as.me/"}
                  />
                </div>
              </div>

              {/* Right Content - Quick Stats */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  Join Thousands Who Found Their Path
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">
                      10,000+
                    </div>
                    <div className="text-white/80">Assessments Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">
                      95%
                    </div>
                    <div className="text-white/80">Match Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">
                      50+
                    </div>
                    <div className="text-white/80">Companies Trust Us</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-2">
                      5min
                    </div>
                    <div className="text-white/80">Assessment Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Cybersecurity Career Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're an individual starting your journey or a company
              building your team, we have the tools to succeed in cybersecurity.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Individual Solution */}
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-[#0C1E56] to-[#1E3A8A] p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">For Individuals</h3>
                  <p className="text-blue-100">
                    Find your perfect cybersecurity career path
                  </p>
                </div>
                <div className="p-8">
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Personalized role matching based on your background
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Clear pathways for technical and non-technical
                        professionals
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        AI-powered interview preparation
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Custom 30-day action plan
                      </span>
                    </div>
                  </div>
                  <CallUsButton
                    title="Start Your Journey"
                    link="/categories"
                    className="w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-[#fff] font-bold py-4 rounded-xl"
                  />
                  {/* <Link href="/categories" className="w-full">
                    <Button className="w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-white font-bold py-4 rounded-xl"></Button>
                  </Link> */}
                </div>
              </CardContent>
            </Card>

            {/* Company Solution */}
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <CardContent className="p-0">
                <div className="bg-gradient-to-br from-[#9FB8CF] to-[#7EA8D9] p-8 text-[#0C1E56]">
                  <h3 className="text-2xl font-bold mb-2">For Companies</h3>
                  <p className="text-blue-900/80">
                    Build and assess your cybersecurity talent
                  </p>
                </div>
                <div className="p-8">
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-blue-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Custom assessment portals for your organization
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-blue-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Team skill gap analysis and reporting
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-blue-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Bulk candidate assessment management
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-blue-600 font-bold text-sm">
                          ✓
                        </span>
                      </div>
                      <span className="text-gray-700">
                        Enterprise-grade security and compliance
                      </span>
                    </div>
                  </div>
                  <CallUsButton
                    title="Get Started"
                    link="/auth/sign-in"
                    className="w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-[#ffffff] font-bold py-4 rounded-xl"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get matched with your ideal cybersecurity role in three simple
              steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0C1E56] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Take Assessment
              </h3>
              <p className="text-gray-600">
                Complete our 5-minute assessment covering skills, experience,
                and personality traits
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0C1E56] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Get Matched
              </h3>
              <p className="text-gray-600">
                Receive your personalized role recommendations with detailed
                match scores
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-[#0C1E56] rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Start Your Journey
              </h3>
              <p className="text-gray-600">
                Access customized learning paths, interview prep, and career
                guidance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0C1E56] to-[#1E3A8A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Discover Your Cybersecurity Path?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who have found their perfect role in
            cybersecurity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/categories">
              <Button
                size="lg"
                className="bg-[#9FB8CF] w-full hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg px-8 py-4 rounded-xl"
              >
                Start Free Assessment
              </Button>
            </Link>
            <CallUsButton
              title="Get Started"
              link="/auth/sign-in"
              className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400">
            <p className="text-lg font-medium mb-4">
              © {new Date().getFullYear()} Cyber Career Paths Finder. All rights
              reserved.
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
