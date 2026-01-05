"use client";

import { useState } from "react";
import { ToggleButton, SaveButton } from "./SharedUI";

export default function NotificationsTab({ onNotify }) {
    const [loading, setLoading] = useState(false);

    const handleSave = () => {
        setLoading(true);
        // Simulating a save delay
        setTimeout(() => {
            setLoading(false);
            onNotify("Notification preferences updated!");
        }, 1000);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                {/* Replaced hardcoded slate with standardized section title class */}
                <h2 className="text-section-title">Alert Preferences</h2>
                {/* Replaced hardcoded slate-500 with standardized description class */}
                <p className="text-section-desc">
                    Control how and when you receive updates about cleaning activities.
                </p>
            </div>

            <div className="space-y-3">
                {/* ToggleButtons will inherit styles from global CSS or their own definitions */}
                <ToggleButton
                    label="Email Activity Summaries"
                    description="Receive daily reports of cleaning tasks for your assigned zones."
                    active
                />
                <ToggleButton
                    label="Push Notifications"
                    description="Get real-time alerts on your mobile device when a task is completed."
                />
                <ToggleButton
                    label="Urgent Cleaning Reminders"
                    description="Alerts sent when a high-priority zone hasn't been cleaned in 24h."
                    active
                />
                <ToggleButton
                    label="System Updates"
                    description="Be notified about new features and scheduled portal maintenance."
                />
            </div>

            <div className="pt-4 border-t border-border">
                {/* Removed inline buttonGradientStyle. 
                  Used .btn-gradient which applies your primary-dark/medium gradient 
                  and .btn-lg for standardized padding/font-size.
                */}
                <SaveButton
                    onClick={handleSave}
                    loading={loading}
                    className="btn-gradient btn-lg w-full md:w-auto"
                />
            </div>
        </div>
    );
}