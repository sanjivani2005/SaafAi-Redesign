"use client";

import { HiOutlineClipboardList } from "react-icons/hi";

import { ClipboardList } from "lucide-react";

export default function CleanerActivityHeader() {
    return (
        <div className="page-header">
            <div className="page-header-content">
                {/* Left content: Icon, Title & Subtext */}
                <div className="page-header-title-section">
                    <div className="page-header-icon">
                        <ClipboardList className="h-6 w-6 text-primary-light" strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="page-header-title">
                            Cleaners Activity
                        </h1>
                        <p className="page-header-subtitle">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-light animate-pulse"></span>
                            Monitor real-time daily cleaning tasks and progress
                        </p>
                    </div>
                </div>

                {/* Right Side: Filter Tabs */}
                <div className="page-header-actions flex bg-white/50 dark:bg-card/50 p-1 rounded-xl border border-primary-light/10 gap-1">
                    <button className="btn btn-primary px-5 py-2 text-sm-standard font-bold">
                        All Tasks
                    </button>

                    <button className="btn btn-secondary px-5 py-2 text-sm-standard font-bold">
                        Ongoing
                    </button>

                    <button className="btn btn-secondary px-5 py-2 text-sm-standard font-bold">
                        Completed
                    </button>
                </div>
            </div>
        </div>
    );
}