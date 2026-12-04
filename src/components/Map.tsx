"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Radio } from "@/types";

// Fix icon issue in NextJS
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function RadioMap({ stations = [] }: { stations: Radio[] }) {
  const validStations = stations
    .filter((s) => s.geo_lat != null && s.geo_long != null)
    .map((s) => ({ ...s, lat: Number(s.geo_lat), lng: Number(s.geo_long) }))
    .filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lng));

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="h-full w-full"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {validStations.map((station) => (
        <Marker key={station.id} position={[station.lat, station.lng]}>
          <Popup>
            <div className="min-w-48 text-[13px] leading-5 text-[#182226]">
              <p className="text-[11px] tracking-[0.08em] text-[#5c6769] uppercase">
                {station.country}
              </p>
              <p className="mt-1 text-base font-semibold leading-tight">
                {station.name}
              </p>
              {station.language && (
                <p className="mt-1 text-[#5c6769]">{station.language}</p>
              )}
              <audio controls preload="none" src={station.url} className="mt-3 w-full" />
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
