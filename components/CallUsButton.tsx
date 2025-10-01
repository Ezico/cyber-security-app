import Link from "next/link";
import { Button } from "./ui/button";

export default function CallUsButton({ title, link }) {
  return (
    <Link href={link}>
      <Button
        size="lg"
        className=" bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg px-8 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 drop-shadow-xl"
      >
        {title}
      </Button>
    </Link>
  );
}
