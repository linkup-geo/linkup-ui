/** A route that ends at a pin. Callers animate `.group`, `.route` and `.pin`. */
export default function RouteDrawing() {
  return (
    <svg width="88" height="56" viewBox="0 0 80 52" fill="none" aria-hidden>
      <g className="group">
        <circle cx="10" cy="40" r="4" fill="currentColor" />
        <path
          className="route"
          d="M10 40 C 22 8, 42 52, 62 26"
          pathLength={1}
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className="pin">
          <path
            d="M62 28c-6-6.500-9-10.500-9-15a9 9 0 0 1 18 0c0 4.500-3 8.500-9 15z"
            fill="currentColor"
          />
          <circle cx="62" cy="13" r="3.200" fill="#fff" />
        </g>
      </g>
    </svg>
  );
}
