"use client";

import { useState } from "react";
import StatusBadge from "./StatusBadge";
import ActionMenu from "./ActionMenu";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import AssignedCleanersModal from "./AssignedCleanersModal";

export default function WashroomRow({ washroom, index }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!washroom) return null;

    // FIXED: Corrected the template literal and URL format
    const mapUrl = washroom.latitude && washroom.longitude
        ? `https://www.google.com/maps/search/?api=1&query=${washroom.latitude},${washroom.longitude}`
        : "#";

    // Data Mapping logic for Cleaners
    const assignments = washroom.cleaner_assignments || [];
    const primaryCleaner = assignments.length > 0 ? assignments[0].cleaner_user?.name : "Unassigned";
    const extraCount = assignments.length > 1 ? assignments.length - 1 : 0;

    return (
        <>
            <tr className="table-row group border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="table-cell table-cell-center font-mono text-slate-400 text-xs">
                    {String(index + 1).padStart(2, '0')}
                </td>

                <td className="table-cell">
                    <Link
                        href={`/dashboard/washrooms/${washroom.id}`}
                        className="font-bold text-primary-dark hover:text-primary-light transition-colors"
                    >
                        {washroom.name}
                    </Link>
                </td>

                <td className="table-cell">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-tight">
                        {washroom.location_types?.name || "N/A"}
                    </span>
                </td>

                <td className="table-cell">
                    <span className="badge-score">
                        {washroom.current_cleaning_score ?? washroom.average_cleaning_score ?? "-"}
                    </span>
                </td>

                <td className="table-cell">
                    <div className="flex items-center gap-1.5 text-accent-gold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="font-bold text-xs">{washroom.averageRating ? washroom.averageRating.toFixed(1) : "0.0"}</span>
                    </div>
                </td>

                {/* CLEANER COLUMN */}
                <td className="table-cell">
                    <div className="flex items-center gap-2">
                        {/* Status Dot */}
                        <div className={`w-1.5 h-1.5 rounded-full ${assignments.length > 0 ? 'bg-accent-green' : 'bg-slate-300'}`}></div>

                        <span className="text-sm font-medium text-slate-700">{primaryCleaner}</span>

                        {extraCount > 0 && (
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-primary-soft text-primary-dark text-[10px] font-black px-2 py-0.5 rounded-full hover:bg-primary-light hover:text-white transition-all ml-1"
                            >
                                +{extraCount} MORE
                            </button>
                        )}
                    </div>
                </td>

                <td className="table-cell text-xs font-medium text-slate-400">
                    {washroom.facility_companies?.name || "N/A"}
                </td>

                <td className="table-cell">
                    <StatusBadge status={washroom.status ? "active" : "inactive"} />
                </td>

                <td className="table-cell table-cell-right">
                    <div className="flex items-center justify-end gap-2">
                        <a
                            href={mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-primary-soft rounded-lg text-slate-400 hover:text-primary-dark transition-all active:scale-90"
                            title="View on Google Maps"
                        >
                            <MapPin className="w-4 h-4" />
                        </a>
                        <ActionMenu washroomId={washroom.id} />
                    </div>
                </td>
            </tr>

            {/* Modal - Because this component uses createPortal, it will render at <body> level */}
            {isModalOpen && (
                <AssignedCleanersModal
                    cleaners={assignments}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </>
    );
}