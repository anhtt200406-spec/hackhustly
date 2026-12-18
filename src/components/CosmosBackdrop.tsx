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
        {/* Whisper-thin orbital trajectories in pale starlight blue */}
        <ellipse
          cx="1160"
          cy="150"
          rx="540"
          ry="210"
          transform="rotate(-14 1160 150)"
          stroke="rgba(125, 211, 237, 0.08)"
          strokeWidth="1"
        />
        <ellipse
          cx="220"
          cy="760"
          rx="480"
          ry="190"
          transform="rotate(12 220 760)"
          stroke="rgba(125, 211, 237, 0.06)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        {/* Calm starlight specks (mostly ice-white & pale cyan, tiny warm star accent) */}
        <circle cx="148" cy="184" r="1.2" fill="rgba(244, 248, 252, 0.42)" />
        <circle cx="312" cy="96" r="1" fill="rgba(125, 211, 237, 0.36)" />
        <circle cx="640" cy="142" r="1.3" fill="rgba(125, 211, 237, 0.52)" />
        <circle cx="892" cy="78" r="1" fill="rgba(244, 248, 252, 0.32)" />
        <circle cx="1290" cy="240" r="1.4" fill="rgba(244, 248, 252, 0.36)" />
        <circle cx="1140" cy="590" r="1.1" fill="rgba(125, 211, 237, 0.3)" />
        <circle cx="420" cy="640" r="1.1" fill="rgba(244, 248, 252, 0.25)" />
        <circle cx="760" cy="780" r="1.2" fill="rgba(232, 190, 107, 0.42)" />
      </svg>
    </div>
  );
}
