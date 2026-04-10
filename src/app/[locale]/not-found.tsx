import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-[120px] sm:text-[180px] font-black text-gray-100 leading-none select-none mb-[-40px] sm:mb-[-60px]">
        404
      </div>
      <h1 className="text-3xl sm:text-5xl font-black uppercase text-gray-900 mb-6 tracking-tight relative">
        Page Not Found
      </h1>
      <p className="text-gray-500 max-w-md mb-10 leading-relaxed italic">
        "The style you're looking for doesn't exist... yet."
      </p>
      <Link
        href="/"
        className="px-12 py-4 bg-black text-white rounded-full font-bold text-sm hover:bg-gray-800 transition-all active:scale-95 shadow-2xl uppercase tracking-wider"
      >
        Back to Shopping
      </Link>
    </div>
  );
}
