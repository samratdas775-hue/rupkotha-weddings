/** Gold ornamental divider used between sections. */
export default function Ornament({ className = "", width = 180 }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,162,39,0.7))",
          minWidth: width / 3,
        }}
      />
      <svg width="18" height="18" viewBox="0 0 24 24" className="text-gold">
        <path
          d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"
          fill="currentColor"
        />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background:
            "linear-gradient(90deg, rgba(201,162,39,0.7), transparent)",
          minWidth: width / 3,
        }}
      />
    </span>
  );
}
