"use client";

import { Camera } from "lucide-react";
import { useState } from "react";

// Assuming these are local components, we apply global classes inside them or here
export default function ProfileTab({ onNotify }) {
    const [loading, setLoading] = useState(false);

    const save = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onNotify("Profile Updated!");
        }, 1000);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
                <div className="relative group">
                    <div className="h-24 w-24 rounded-full border-4 border-primary-light/20 overflow-hidden bg-muted">
                        <img
                            src="/image/dashboard img.png"
                            alt="Avatar"
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 bg-primary-dark text-white rounded-full border-2 border-background hover:bg-primary-medium transition-all shadow-md active:scale-90">
                        <Camera className="h-4 w-4" />
                    </button>
                </div>
                <div>
                    <h3 className="text-lg font-black text-foreground">Omkar Saaf</h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        Zonal Supervisor
                    </p>
                </div>
            </div>

            {/* Form Section */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-input" defaultValue="Omkar Saaf" />
                </div>

                <div className="form-group">
                    <label className="form-label">Official Email</label>
                    <input type="email" className="form-input opacity-60 cursor-not-allowed" defaultValue="omkar.saaf@safai.gov.in" disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="text" className="form-input" defaultValue="+91 98765 43210" />
                </div>

                <div className="form-group">
                    <label className="form-label">Assigned Zone</label>
                    <input type="text" className="form-input opacity-60 cursor-not-allowed" defaultValue="Nagpur Urban" disabled />
                </div>
            </div>

            {/* Standardized Primary Button */}
            <button
                onClick={save}
                disabled={loading}
                className="btn-global btn-lg w-full md:w-auto shadow-lg shadow-primary-dark/10"
            >
                {loading ? (
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Updating...</span>
                    </div>
                ) : (
                    "Save Changes"
                )}
            </button>
        </div>
    );
}