"use client";

import { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";

export default function ConnectivityMonitor() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Initial check
    if (!navigator.onLine) {
      setIsOffline(true);
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] animate-bounce">
      <div className="bg-red-600 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl font-bold text-sm">
        <WifiOff size={18} />
        <span>You are currently offline</span>
      </div>
    </div>
  );
}
