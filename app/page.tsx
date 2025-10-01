import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CallUsButton from "@/components/CallUsButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Background Image */}
      <section
        className="relative bg-cover bg-center bg-no-repeat min-h-[60vh] flex items-center"
        style={{
          backgroundImage: "url('/images/cyber-woman-professional.png')",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1E56]/95 via-[#0C1E56]/85 to-[#9FB8CF]/75"></div>

        {/* Subtle Pattern Overlay for Depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C1E56]/20 to-[#0C1E56]/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl">
              Cyber Career Paths Finder
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
              Find Your Perfect Cybersecurity Career Path
            </p>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto drop-shadow-md">
              Ready to pivot into one of today's most in-demand fields? Our
              assessment will match you with the perfect cybersecurity role
              based on your unique skills, experience, and personality.
            </p>

            {/* <p className="mb-6 font-medium text-gray-700">
              Prefer a personal touch? Speak directly with one of our
              cybersecurity career experts.
            </p> */}

            <div className="flex flex-col m-auto justify-center sm:flex-row gap-4">
              <Link href="/categories">
                <Button
                  size="lg"
                  className="bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 drop-shadow-xl"
                >
                  Start Your Assessment
                </Button>
              </Link>
              <CallUsButton
                title={"Need help? give us a call"}
                link={"https://cybercareerpaths.as.me/"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <main className="flex-1 bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-5xl mx-auto shadow-2xl rounded-3xl border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-12">
                {/* Main Heading */}
                <div className="text-center">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                    Discover Your Cybersecurity Calling
                  </h2>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                    In just 5 minutes, you'll discover which cybersecurity path
                    aligns with your strengths and interests.
                  </p>
                </div>

                {/* Features Section */}
                <div className="bg-[#9FB8CF] p-8 md:p-10 rounded-2xl border border-[#9FB8CF]">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                    Why Cyber Career Paths Finder?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          Personalized role matching based on your background
                        </span>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          Clear pathways for both technical and non-technical
                          professionals
                        </span>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          AI-powered interview preparation for your target role
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          Custom 30-day action plan to jumpstart your transition
                        </span>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          Targeted skill recommendations and certification
                          guidance
                        </span>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-[#0C1E56] rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            ✓
                          </span>
                        </div>
                        <span className="text-white font-medium">
                          Comprehensive career transition support and resources
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="text-center bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                  <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                    Join thousands of professionals who have successfully
                    transitioned into cybersecurity careers.
                  </p>
                  <Link href="/categories">
                    <Button
                      size="lg"
                      className="bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                    >
                      Begin Your Journey
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0C1E56] py-8 border-t border-[#0C1E56]">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white font-medium">
            © {new Date().getFullYear()} Cyber Career Paths Finder. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
