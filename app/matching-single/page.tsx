import Matching from "@/components/MatchingSingle";

export default function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const recordId = searchParams.id || null;

  return <Matching recordIdFromURL={recordId} />;
}
