export default function TriangleAccent({ className = "", flip = false }) {
  return (
    <svg
      className={`triangle-accent ${className}`}
      viewBox="0 0 40 40"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 0 L40 0 L40 40 Z" fill="currentColor" />
    </svg>
  );
}
