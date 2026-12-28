/** Flag of Nigeria: green, white, green vertical bands. */
export function Flag({ width = 24, className = '' }: { width?: number; className?: string }) {
  return (
    <svg
      width={width}
      height={(width * 2) / 3}
      viewBox="0 0 3 2"
      role="img"
      aria-label="Flag of Nigeria"
      className={`inline-block shrink-0 rounded-[3px] ring-1 ring-black/15 ${className}`}
    >
      <rect width="3" height="2" fill="#ffffff" />
      <rect width="1" height="2" fill="#008751" />
      <rect x="2" width="1" height="2" fill="#008751" />
    </svg>
  );
}

export function NigeriaStripe() {
  return <div className="ng-stripe" aria-hidden="true" />;
}
