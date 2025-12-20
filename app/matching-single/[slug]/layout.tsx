import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cyber Career Paths Finder",
  description: "Find Your Perfect Cybersecurity Career Path",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

// const { slug } = useParams();
// useEffect(() => {
//   const fetchCompany = async () => {
//     if (!slug) {
//       setLoadingCompany(false);
//       return;
//     }

//     const { data, error } = await supabaseAdmin
//       .from("companies")
//       .select(
//         "id, name, slug, logo_url, website_url, branding_colors, contact_email, contact_phone"
//       )
//       .eq("slug", slug)
//       .single();
//     if (error) {
//       console.error("Error fetching company:", error.message);
//       setCompany(MOCK_COMPANY);
//     } else {
//       setCompany(data || MOCK_COMPANY);
//     }

//     setLoadingCompany(false);
//   };

//   fetchCompany();
// }, [slug]);
