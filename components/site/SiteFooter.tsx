import { Instagram } from "lucide-react";

const BOOKING_URL = "https://cybercareerpaths.as.me/";

/** Footer shared by the public pages. */
export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <img src="/logo.jpg" alt="" className="h-8 w-8 rounded-lg object-cover ring-1 ring-slate-200" />
          <span className="text-sm text-slate-500">
            © {new Date().getFullYear()} Cyber Career Paths. All rights reserved.
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          <a
            href="https://instagram.com/cybercareerpaths"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#0D1E56]"
          >
            <Instagram className="h-4 w-4" /> @cybercareerpaths
          </a>
          <a href="#" className="hover:text-[#0D1E56]">
            Privacy
          </a>
          <a href="#" className="hover:text-[#0D1E56]">
            Terms
          </a>
          <a href={BOOKING_URL} className="hover:text-[#0D1E56]">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
