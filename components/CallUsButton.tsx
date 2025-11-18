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
        className={`${className} w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 border-white text-white font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 drop-shadow-xl`}
      >
        {title}
      </Button>
    </Link>
  );
}
