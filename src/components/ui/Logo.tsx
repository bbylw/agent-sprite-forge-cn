export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g className="logo-mark__spark">
        <rect x="25" y="2" width="2" height="2" />
        <rect x="23" y="4" width="2" height="2" />
        <rect x="27" y="4" width="2" height="2" />
        <rect x="25" y="6" width="2" height="2" />
      </g>
      <g className="logo-mark__body">
        <rect x="7" y="9" width="17" height="3" />
        <rect x="24" y="10" width="3" height="2" />
        <rect x="27" y="11" width="2" height="1" />
        <rect x="4" y="9" width="3" height="2" />
        <rect x="12" y="12" width="8" height="3" />
        <rect x="10" y="15" width="12" height="3" />
        <rect x="6" y="18" width="20" height="4" />
      </g>
      <rect className="logo-mark__hot" x="12" y="9" width="4" height="3" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? "brand--compact" : ""}`}>
      <LogoMark size={compact ? 26 : 30} />
      <span className="brand__text">
        <em>AGENT</em>
        <strong>SPRITE FORGE</strong>
      </span>
    </span>
  );
}
