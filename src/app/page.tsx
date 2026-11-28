import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-8 px-6 py-20">
      <div className="space-y-3">
        <p className="text-sm font-medium text-zinc-500">Migration · Step 1 of 10</p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
          {siteConfig.name}
        </h1>
        <p className="text-lg leading-relaxed text-zinc-600">
          {siteConfig.description}
        </p>
      </div>

      <ul className="list-inside list-disc space-y-2 text-sm text-zinc-600">
        <li>Legacy static site is in <code className="text-zinc-800">backup/legacy-static-site/</code></li>
        <li>Next.js 16 + React 19 + TypeScript + Tailwind CSS 4</li>
        <li>Backend folder reserved; health check at <code className="text-zinc-800">/api/health</code></li>
      </ul>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/api/health"
          className="inline-flex items-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          API health
        </Link>
        <p className="text-sm text-zinc-500">
          Commit and push Step 1, then return and say <strong>Step 2</strong> in chat.
        </p>
      </div>
    </main>
  );
}