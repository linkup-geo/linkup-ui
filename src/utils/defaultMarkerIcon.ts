import L from "leaflet";

/** A pin in the app's green, used on every map. */
export const defaultMarkerIcon = L.divIcon({
  className: "map-pin",
  html: `<svg width="28" height="36" viewBox="0 0 28 36" aria-hidden="true"><path d="M14 35C8 26 1 20.500 1 13.500a13 13 0 0 1 26 0C27 20.500 20 26 14 35z" fill="#2e7d32" stroke="#fff" stroke-width="2"/><circle cx="14" cy="13.500" r="5" fill="#fff"/></svg>`,
  iconSize: [28, 36],
  iconAnchor: [14, 35],
  popupAnchor: [0, -32],
});
