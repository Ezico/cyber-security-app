import Link from "next/link";
import { Button } from "./ui/button";

export default function CallUsButton({
  title,
  link,
  className,
}: {
  title: string;
  link: string;
  className?: string;
}) {
  return (
    <Link href={link}>
      <Button
        size="lg"
        className={`w-full bg-[#0D1E56] hover:bg-[#162B70] text-white font-semibold text-base h-12 px-6 rounded-xl shadow-sm transition-colors ${className ?? ""}`}
      >
        {title}
      </Button>
    </Link>
  );
}
