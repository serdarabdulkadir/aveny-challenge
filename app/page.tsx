import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <span className="mb-4 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 uppercase tracking-wider">
        Product Engineering Studio
      </span>
      <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-4">
        Aveny
      </h1>
      <p className="text-lg text-gray-500 mb-8 max-w-md">
        Modern web uygulamaları, SaaS sistemleri ve dijital ürünler geliştiriyoruz.
      </p>
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Projeleri Gör
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
