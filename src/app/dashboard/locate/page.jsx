"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import SaafAIMap from "@/components/map/SaafAIMap";
import { Search, MapPin, Info, ArrowLeft, XCircle } from "lucide-react";
import Link from "next/link";

function MapContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const zoneIdFilter = searchParams.get("zoneId");

  const [selectedLocation, setSelectedLocation] = useState(null);
  const [searchText, setSearchText] = useState("");

  const clearZoneFilter = () => {
    router.push("/dashboard/locate"); // Navigates to the map without query params
  };

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-background overflow-hidden">
      {/* BRANDED HEADER */}
      <header className="px-6 py-4 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 shadow-sm z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-[1600px] mx-auto">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/locationHierarchy"
              className="p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full text-slate-400 transition-colors"
            >
              <ArrowLeft size={20} strokeWidth={3} />
            </Link>
            <div>
              <h1 className="text-xl font-black text-[#007C85] dark:text-[#58BECF] uppercase tracking-tight flex items-center gap-2">
                <MapPin className="text-[#58BECF]" size={20} strokeWidth={3} />
                Locate on Map
              </h1>
              {zoneIdFilter && (
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-[10px] font-bold text-blue-600 dark:text-blue-300 uppercase tracking-widest flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">
                    <Info size={12} />
                    Zone ID: {zoneIdFilter}
                  </p>
                  <button
                    onClick={clearZoneFilter}
                    className="text-[10px] font-bold text-red-500 hover:text-red-700 uppercase flex items-center gap-1"
                  >
                    <XCircle size={12} /> Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full max-w-xl group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search specific washrooms..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-medium text-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 transition-all shadow-sm"
            />
          </div>
        </div>
      </header>

      {/* MAP VIEW - Flex-1 ensures it takes all remaining vertical space */}
      <main className="flex-1 relative w-full overflow-hidden bg-slate-50">
        <SaafAIMap
          selectedLocation={selectedLocation}
          onSelectLocation={setSelectedLocation}
          searchText={searchText}
          zoneIdFilter={zoneIdFilter}
        />
      </main>
    </div>
  );
}

export default function LocatePage() {
  return (
    <Suspense fallback={
      <div className="h-screen w-full flex flex-col items-center justify-center bg-white dark:bg-slate-900">
        <div className="relative">
          <div className="h-16 w-16 border-4 border-blue-100 dark:border-slate-800 border-t-blue-500 rounded-full animate-spin" />
          <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500" size={24} />
        </div>
        <p className="mt-6 font-black text-blue-900 dark:text-blue-400 uppercase tracking-[0.4em] text-[10px] animate-pulse">
          Loading Geospatial Interface
        </p>
      </div>
    }>
      <MapContent />
    </Suspense>
  );
}