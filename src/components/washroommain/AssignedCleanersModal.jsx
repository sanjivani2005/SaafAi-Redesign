"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, User, Phone, ShieldCheck } from "lucide-react";

export default function AssignedCleanersModal({ cleaners, onClose }) {
    const [mounted, setMounted] = useState(false);

    // Only render on the client to avoid hydration mismatch
    useEffect(() => {
        setMounted(true);
        // Prevent background scrolling when modal is open
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    if (!cleaners || !mounted) return null;

    const modalContent = (
        <div className="form-overlay" style={{ zIndex: 1000 }} onClick={onClose}>
            {/* stopPropagation prevents clicking the white box from closing the modal */}
            <div className="form-container" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="form-header">
                    <div className="flex items-center gap-3">
                        <div className="form-icon-button">
                            <ShieldCheck size={18} />
                        </div>
                        <h3 className="form-header-title">
                            Assigned Cleaners
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="form-header-close"
                    >
                        <X size={20} strokeWidth={3} />
                    </button>
                </div>

                {/* Cleaners List */}
                <div className="form-body space-y-3 max-h-[400px] overflow-y-auto">
                    {cleaners.length > 0 ? (
                        cleaners.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-muted border border-border group transition-all">
                                <div className="text-left space-y-1">
                                    <div className="flex items-center gap-2">
                                        <User size={12} className="text-primary-medium" />
                                        <p className="text-sm font-bold text-foreground">
                                            {item.cleaner_user?.name || "Unknown User"}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone size={10} className="text-muted-foreground" />
                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">
                                            {item.cleaner_user?.phone || "No Phone"}
                                        </p>
                                    </div>
                                </div>

                                <span className={`badge ${item.status === 'assigned' ? 'badge-status active' : 'badge-status inactive'}`}>
                                    {item.status}
                                </span>
                            </div>
                        ))
                    ) : (
                        <p className="text-center py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                            No cleaners assigned
                        </p>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-3 bg-muted border-t border-border">
                    <p className="text-[8px] font-black text-muted-foreground uppercase tracking-[0.3em] text-center">
                        Safai Portal Registry
                    </p>
                </div>
            </div>
        </div>
    );

    // Teleport the modal content to the end of the <body> tag
    return createPortal(modalContent, document.body);
}