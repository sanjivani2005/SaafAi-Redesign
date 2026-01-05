"use client";

import { LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function Header({ onMenuClick }) {
  const router = useRouter();

  // Function to handle Sign Out logic
  const handleLogout = () => {
    // 1. Clear session and local storage data
    localStorage.clear();
    sessionStorage.clear();

    // 2. Clear authentication cookies (if applicable)
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });

    // 3. Redirect the user back to the login page
    router.push("auth/login");
  };

  return (
    <header className="header-main">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        {/* Left side */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="btn-icon md:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <h1 className="text-lg font-semibold text-foreground">
            Nagpur Municipal Corporation
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <ThemeToggle />

          <div className="h-4 w-[1px] border-primary-light mx-1 hidden md:block" />

          {/* PROFILE LINK */}
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-all"
          >
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=TestIntern"
              alt="User Avatar"
              className="h-9 w-9 rounded-full border-2 border-primary-light bg-card group-hover:ring-2 group-hover:ring-primary-light/30 transition-all"
            />

            <p className="hidden text-sm-standard font-bold text-foreground md:block group-hover:text-primary-dark transition-colors">
              Test Intern
            </p>
          </Link>

          <div className="h-4 w-[1px] border-primary-light mx-1 hidden md:block" />

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="btn-icon rounded-full h-9 w-9 hover:bg-accent-red hover:text-white hover:border-accent-red active:scale-90"
            aria-label="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}