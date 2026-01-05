"use client";

import { KeyRound, ShieldCheck } from "lucide-react";
import { InputField, ToggleButton, SaveButton } from "./SharedUI";
import { useState } from "react";

export default function SecurityTab({ onNotify }) {
    const [loading, setLoading] = useState(false);

    const save = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onNotify("Security Settings Saved!");
        }, 1000);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Standardized Section Title */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-soft rounded-lg text-primary-medium">
                    <ShieldCheck size={20} />
                </div>
                <h2 className="text-section-title">Security & Privacy</h2>
            </div>

            {/* Standardized Card Container using .card-global */}
            <div className="card-global bg-primary-light/5 border-primary-light/20">
                <div className="flex items-center gap-2 mb-6">
                    <KeyRound className="h-4 w-4 text-primary-medium" />
                    <span className="text-label uppercase tracking-widest">Update Password</span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Ensure InputField inside SharedUI uses .form-group, .form-label, and .form-input */}
                    <div className="form-group">
                        <InputField label="Current Password" type="password" placeholder="••••••••" />
                    </div>
                    <div className="form-group">
                        <InputField label="New Password" type="password" placeholder="••••••••" />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <ToggleButton
                    label="Two-Factor Authentication (2FA)"
                    description="Secure your account with a mobile code."
                />
                <ToggleButton
                    label="Session Timeout"
                    description="Auto logout after 30 mins."
                    active
                />
            </div>

            {/* SaveButton using .btn-global or .btn-primary */}
            <div className="pt-4 flex justify-end">
                <SaveButton
                    onClick={save}
                    loading={loading}
                    // Removed inline style; logic should now be handled by btn-primary in SharedUI or via className
                    className="btn-primary min-w-[140px] shadow-md hover:shadow-primary-medium/20 active:scale-95 transition-all"
                />
            </div>
        </div>
    );
}