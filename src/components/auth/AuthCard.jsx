"use client";
import React from "react";

export default function AuthCard({ title, subtitle, customLogo, logoUrl = "/globe.svg", children, footer }) {
  return (
    <div className="w-full">
      <div className="card-auth w-full max-w-md mx-auto relative overflow-hidden">

        {/* Decorative Header Detail */}
        <div className="header-decorative-line absolute top-0 left-0 w-full" />

        <div className="flex flex-col items-center mb-6">
          {/* Logo Container */}
          {customLogo ? (
            customLogo
          ) : (
            <div className="icon-container w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm transition-all hover:scale-105">
              <img
                src={logoUrl}
                alt="portal logo"
                className="w-9 h-9 opacity-80"
              />
            </div>
          )}

          <h1 className="text-2xl font-black text-foreground uppercase tracking-tight text-center">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs-standard font-bold text-primary-secondary uppercase tracking-widest opacity-70 mt-2 text-center">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {children}
        </div>

        {footer && (
          <div className="mt-8 pt-6 border-t border-border text-center">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}