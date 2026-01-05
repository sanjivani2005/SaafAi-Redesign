"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { GoogleMap, Marker, useLoadScript, Autocomplete } from "@react-google-maps/api";
import locations from "@/data/locations";
import MapLegend from "./MapLegend";
import LocationInfoPanel from "./LocationInfoPanel";

const containerStyle = {
    width: "100%",
    height: "100%",
};

const defaultCenter = { lat: 21.1458, lng: 79.0882 };

// FIXED: Using standard Google pin icons. 
// Replace these with your own public URLs or local SVG paths (/icons/pin-green.png)
const statusIcon = {
    TOP: "http://maps.google.com/mapfiles/ms/icons/green-dot.png",
    ATTENTION: "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
    UNASSIGNED: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
};

const libraries = ["places"];
// Custom Map Styles for a cleaner administrative look
const mapStyles = [
    { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
    { featureType: "transit", elementType: "labels.icon", stylers: [{ visibility: "off" }] }
];

export default function SaafAIMap({
    selectedLocation,
    onSelectLocation,
    searchText = "",
    zoneIdFilter,
}) {
    // Ensure API Key exists
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: apiKey || "",
        libraries: libraries,
        id: 'google-map-script',
    });

    const [map, setMap] = useState(null);

    const onLoad = useCallback((mapInstance) => {
        setMap(mapInstance);
    }, []);

    // 1. FILTER LOGIC: Memoized to prevent unnecessary re-renders
    const filteredLocations = useMemo(() => {
        return locations.filter((loc) => {
            const matchesSearch = loc.name.toLowerCase().includes(searchText.toLowerCase());
            const matchesZone = zoneIdFilter ? String(loc.type_id) === String(zoneIdFilter) : true;
            return matchesSearch && matchesZone;
        });
    }, [searchText, zoneIdFilter]);

    // 2. AUTO-ZOOM LOGIC
    useEffect(() => {
        if (map && filteredLocations.length > 0 && window.google) {
            const bounds = new window.google.maps.LatLngBounds();
            filteredLocations.forEach((loc) => bounds.extend(loc.position));

            map.fitBounds(bounds);

            if (filteredLocations.length === 1) {
                map.setZoom(16);
            }
        }
    }, [map, filteredLocations]);

    // Error UI
    if (loadError) {
        return (
            <div className="h-[600px] w-full flex items-center justify-center bg-slate-50 dark:bg-slate-800 p-4 border rounded-xl">
                <div className="text-center">
                    <p className="text-red-600 font-bold">Map Load Error</p>
                    <p className="text-xs text-slate-500">{loadError.message}</p>
                    <p className="mt-2 text-[10px] bg-red-100 p-2 rounded">Check if Maps JavaScript API is enabled in Google Cloud Console</p>
                </div>
            </div>
        );
    }

    // Loading State
    if (!isLoaded) {
        return (
            <div className="h-[600px] w-full flex items-center justify-center bg-slate-100 animate-pulse rounded-xl">
                <p className="text-slate-400 font-medium">Initializing Google Maps...</p>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full" style={{ minHeight: '600px' }}>
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={defaultCenter}
                zoom={13}
                onLoad={onLoad}
                options={{
                    fullscreenControl: false,
                    mapTypeControl: true,
                    streetViewControl: false,
                    styles: mapStyles,
                }}
            >
                {filteredLocations.map((loc) => (
                    <Marker
                        key={loc.id}
                        position={loc.position}
                        // Fallback to a default if status doesn't match
                        icon={statusIcon[loc.status] || statusIcon.UNASSIGNED}
                        onClick={() => onSelectLocation(loc)}
                    />
                ))}
            </GoogleMap>

            {/* Info Panel Overlay */}
            {selectedLocation && (
                <LocationInfoPanel
                    location={selectedLocation}
                    onClose={() => onSelectLocation(null)}
                />
            )}

            <MapLegend />

            {/* No Results Overlay */}
            {filteredLocations.length === 0 && (
                <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border shadow-lg z-20">
                    <p className="text-[11px] font-bold text-slate-600 uppercase tracking-tighter">
                        No locations found matching filters
                    </p>
                </div>
            )}
        </div>
    );
}