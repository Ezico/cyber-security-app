import { redirect } from "next/navigation";

// /c/<company> is the short link companies share; the assessment itself lives
// at /c/<company>/assessment, which also handles unknown companies.
export default async function CompanyShortLink({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/c/${encodeURIComponent(slug)}/assessment`);
}
