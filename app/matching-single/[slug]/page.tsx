import Matching from "@/components/MatchingClient";

export default function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const recordId = searchParams.id || null;

  return <Matching recordIdFromURL={recordId} />;
}
