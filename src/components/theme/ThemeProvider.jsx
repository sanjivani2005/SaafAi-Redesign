"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useLoadScript } from "@react-google-maps/api"; // Added missing import
import { useMemo } from "react";

export function ThemeProvider({ children }) {
  // Memoize libraries to prevent unnecessary re-renders/script re-loads
  const libraries = useMemo(() => ["places"], []);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries,
    id: 'google-map-script',
  });

  // Handle Loading and Error states
  if (loadError) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50 text-red-600 font-bold p-4 text-center">
        Google Maps API Error: {loadError.message}<br />
        Check your API key and Network connection.
      </div>
    );
  }

  // Prevent rendering the app until the script is ready
  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium animate-pulse uppercase tracking-widest text-xs">
          Initializing Map Systems...
        </p>
      </div>
    );
  }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}