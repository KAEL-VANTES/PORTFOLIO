import Link from "next/link";
import { withBasePath } from "@/config/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#54E5D0]">
          404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-medium text-[#E8EEF9]">
          Page not found
        </h1>
        <Link
          href={withBasePath("/")}
          className="mt-7 inline-flex rounded-lg bg-[#54E5D0] px-5 py-3 font-heading text-sm font-medium text-[#09182B]"
        >
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
