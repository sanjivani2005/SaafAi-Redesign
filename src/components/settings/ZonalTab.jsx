"use client";

import { useState } from "react";
import { SaveButton } from "./SharedUI";
import { Map, Info } from "lucide-react";

export default function ZonalTab({ onNotify }) {
    const [loading, setLoading] = useState(false);

    // Initial zones based on your hierarchy
    const zones = [
        "Nagpur Urban",
        "Dharampeth Zone",
        "Sadar Zone",
        "Nehru Nagar Zone",
        "Manish Nagar Zone",
        "Nagpur East"
    ];

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onNotify("Zonal configuration saved!");
        }, 1000);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header Section using Semantic Typography */}
            <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-soft text-primary-medium">
                    <Map size={24} />
                </div>
                <div>
                    <h2 className="text-section-title">Hierarchy Visibility</h2>
                    <p className="text-section-desc">
                        Configure which zones appear in your quick-access dashboard and daily reports.
                    </p>
                </div>
            </div>

            {/* Grid using Global Card styles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {zones.map((zone) => (
                    <label
                        key={zone}
                        className="p-4 border border-border rounded-2xl flex items-center justify-between hover:border-primary-light/50 transition-all bg-card group cursor-pointer"
                    >
                        <div className="flex flex-col">
                            <span className="text-xs font-black text-foreground uppercase tracking-tight group-hover:text-primary-medium transition-colors">
                                {zone}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">
                                Active Coverage
                            </span>
                        </div>
                        <input
                            type="checkbox"
                            className="form-checkbox h-5 w-5 rounded-lg border-border text-primary-medium focus:ring-primary-light transition-all cursor-pointer"
                            defaultChecked
                        />
                    </label>
                ))}
            </div>

            {/* Info Box using Muted Theme Tokens */}
            <div className="p-4 bg-muted border border-border rounded-2xl flex gap-3 items-center">
                <Info size={16} className="text-primary-light shrink-0" />
                <p className="text-[10px] text-muted-foreground font-bold uppercase leading-relaxed tracking-wide">
                    Note: Disabling a zone here only hides it from your personal view.
                    It will still be tracked in the master inspection registry.
                </p>
            </div>

            {/* Save Action */}
            <div className="pt-4 border-t border-border">
                <SaveButton onClick={handleSave} loading={loading} />
            </div>
        </div>
    );
}