export function CosmosBackdrop() {
  return (
    <div className="cosmos-backdrop" aria-hidden="true">
      <div className="cosmos-backdrop__glow" />
      <div className="cosmos-backdrop__mist" />
      <svg
        className="cosmos-backdrop__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Whisper-thin orbital trajectories — space vibe without clutter */}
        <ellipse
          cx="1180"
          cy="140"
          rx="520"
          ry="210"
          transform="rotate(-14 1180 140)"
          stroke="rgba(241, 238, 230, 0.05)"
          strokeWidth="1"
        />
        <ellipse
          cx="220"
          cy="760"
          rx="460"
          ry="180"
          transform="rotate(12 220 760)"
          stroke="rgba(241, 238, 230, 0.04)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        {/* Minimal calm star specks */}
        <circle cx="148" cy="184" r="1.2" fill="rgba(241, 238, 230, 0.34)" />
        <circle cx="312" cy="96" r="1" fill="rgba(241, 238, 230, 0.24)" />
        <circle cx="640" cy="142" r="1.1" fill="rgba(255, 91, 36, 0.45)" />
        <circle cx="892" cy="78" r="1" fill="rgba(241, 238, 230, 0.26)" />
        <circle cx="1290" cy="240" r="1.3" fill="rgba(241, 238, 230, 0.3)" />
        <circle cx="1140" cy="590" r="1" fill="rgba(241, 238, 230, 0.22)" />
        <circle cx="420" cy="640" r="1.1" fill="rgba(241, 238, 230, 0.2)" />
        <circle cx="760" cy="780" r="1.2" fill="rgba(255, 91, 36, 0.32)" />
      </svg>
    </div>
  );
}
