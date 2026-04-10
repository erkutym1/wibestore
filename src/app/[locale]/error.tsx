"use client";

import { useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("Common");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
        </svg>
      </div>
      <h1 className="text-3xl sm:text-4xl font-black uppercase text-gray-900 mb-4 tracking-tight">
        Something went wrong!
      </h1>
      <p className="text-gray-500 max-w-md mb-10 leading-relaxed">
        We apologize for the inconvenience. An error occurred while processing your request. 
        You can try refreshing the page or going back to the home page.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => reset()}
          className="px-10 py-4 bg-black text-white rounded-full font-bold text-sm hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-10 py-4 border-2 border-gray-100 rounded-full font-bold text-sm text-black hover:bg-gray-50 transition-all active:scale-95"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
