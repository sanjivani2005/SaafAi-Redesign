"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  ChevronDown,
  Layers3,
  ListChecks,
  LogOut,
  Map,
  MapPin,
  MenuSquare,
  MessageSquare,
  Plus,
  Settings,
  Users,
  Wrench,
} from "lucide-react";

/* ---------------- NAV DATA ---------------- */
const navSections = [
  {
    heading: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
      {
        label: "Location Hierarchy",
        icon: Layers3,
        children: [
          { label: "View Hierarchy", href: "/dashboard/locationHierarchy" },
          { label: "Add Hierarchy", href: "/dashboard/locationHierarchy/add", icon: Plus },
        ],
      },
      {
        label: "Washrooms",
        icon: Wrench,
        children: [
          { label: "Washrooms List", href: "/dashboard/washrooms" },
          { label: "Add Washroom", href: "/dashboard/washrooms/add", icon: Plus },
        ],
      },
    ],
  },
  {
    heading: "Operations",
    items: [
      {
        label: "User Management",
        icon: Users,
        children: [
          { label: "User List", href: "/dashboard/user-management" },
          { label: "Add User", href: "/dashboard/user-management/add-user", icon: Plus },
        ],
      },
      {
        label: "Cleaner Mapping",
        icon: Map,
        children: [
          { label: "Mapped List", href: "/dashboard/cleaner-assignments" },
          { label: "Add Mapping", href: "/dashboard/cleaner-assignments/add", icon: ListChecks },
        ],
      },
      { label: "Locate On Map", href: "/dashboard/locate", icon: MapPin },
      { label: "Cleaner Activity", href: "/dashboard/cleaner-activity", icon: Activity },
      { label: "User Review", href: "/dashboard/user-reviews", icon: MessageSquare },
      { label: "Reports", href: "/dashboard/reports", icon: MenuSquare },
    ],
  },
];

/* ---------------- SIDEBAR ---------------- */
export default function Sidebar({ open, onClose, collapsed, onToggleCollapse }) {
  const pathname = usePathname();

  const initialOpen = useMemo(() => {
    const state = {};
    navSections.forEach((section) => {
      section.items.forEach((item) => {
        if (item.children) {
          state[item.label] = item.children.some((child) =>
            pathname.startsWith(child.href)
          );
        }
      });
    });
    return state;
  }, [pathname]);

  const [openGroups, setOpenGroups] = useState(initialOpen);

  useEffect(() => {
    setOpenGroups(initialOpen);
  }, [initialOpen]);

  const isActive = (href) => pathname.startsWith(href);

  return (
    <aside
      className={`sidebar fixed inset-y-0 left-0 z-40 flex ${collapsed ? "w-20" : "w-72"
        } flex-col transition-transform duration-200 md:static ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
    >
      {/* HEADER */}
      <div className="flex h-16 items-center gap-3 px-4">
        {!collapsed && (
          <>
            <div className="icon-container-light h-10 w-10 rounded-xl flex items-center justify-center">
              <Image
                src="/image/dashboard img.png"
                alt="Safai Logo"
                width={32}
                height={32}
                unoptimized
              />
            </div>
            <div className="flex-1">
              <p className="text-xs-standard text-medium-gray">Admin Console</p>
              <p className="text-sm-standard font-semibold text-dark-gray">Safai</p>
            </div>
          </>
        )}
        <button
          onClick={onToggleCollapse}
          className="btn-icon ml-auto h-8 w-8"
        >
          <ChevronDown className={`h-4 w-4 text-primary-medium ${collapsed ? "-rotate-90" : "rotate-90"}`} />
        </button>
      </div>

      {/* NAV - Proper Container */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-3 py-4">
          {navSections.map((section, sectionIndex) => (
            <div key={section.heading}>
              {!collapsed && (
                <p className="px-3 mb-3 text-xs-standard font-semibold uppercase tracking-wide text-light-gray">
                  {section.heading}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  if (!item.children) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={onClose}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${active
                          ? "nav-item-active"
                          : "nav-item"
                          }`}
                      >
                        <Icon className="h-5 w-5" />
                        {!collapsed && item.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label}>
                      <button
                        onClick={() =>
                          setOpenGroups((p) => ({
                            ...p,
                            [item.label]: !p[item.label],
                          }))
                        }
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium nav-item"
                      >
                        <Icon className="h-5 w-5" />
                        {!collapsed && (
                          <>
                            <span className="flex-1 text-left">{item.label}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition ${openGroups[item.label] ? "rotate-180" : ""
                                }`}
                            />
                          </>
                        )}
                      </button>

                      {!collapsed && openGroups[item.label] && (
                        <div className="mt-1 ml-8 space-y-0.5">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={onClose}
                              className={`block rounded-lg px-3 py-2 text-sm transition ${isActive(child.href)
                                ? "nav-item-active"
                                : "nav-item"
                                }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {/* Divider line between Overview and Operations sections */}
              {!collapsed && sectionIndex < navSections.length - 1 && (
                <div className="h-px bg-border my-4 mx-3"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="border-t border-border p-4 bg-background">
        <Link
          href="/dashboard/settings"
          onClick={onClose}
          className={`flex items-center gap-3 mb-3 p-1.5 rounded-xl transition-all group cursor-pointer ${pathname === "/dashboard/settings"
              ? "bg-primary-soft" // Uses your light cyan variant
              : "hover:bg-slate-50 dark:hover:bg-muted"
            }`}
        >
          {/* Profile Initials / Avatar */}
          <div className={`h-9 w-9 rounded-full flex items-center justify-center font-black transition-transform group-hover:scale-110 ${pathname === "/dashboard/settings"
              ? "bg-primary-medium text-white"
              : "bg-primary-soft text-primary-medium dark:bg-muted dark:text-primary-light"
            }`}>
            TI
          </div>

          {!collapsed && (
            <div className="flex-1 overflow-hidden text-left">
              <p className={`text-sm font-bold truncate transition-colors ${pathname === "/dashboard/settings"
                  ? "text-primary-medium dark:text-primary-light"
                  : "text-foreground group-hover:text-primary-medium dark:group-hover:text-primary-light"
                }`}>
                Test Intern
              </p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                Admin Account
              </p>
            </div>
          )}

          {/* Settings Icon */}
          {!collapsed && (
            <Settings className={`h-4 w-4 transition-transform group-hover:rotate-45 ${pathname === "/dashboard/settings"
                ? "text-primary-medium dark:text-primary-light"
                : "text-muted-foreground"
              }`} />
          )}
        </Link>

        {/* Logout Button */}
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-100 dark:hover:border-rose-900/50 transition-all group">
          <LogOut className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}