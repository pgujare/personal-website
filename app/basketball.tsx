"use client";

export default function Basketball() {
  return (
    <button type="button" className="ball" aria-label="Bounce the basketball"
      onClick={event => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const icon = event.currentTarget.querySelector("svg")!;
        icon.getAnimations().forEach(animation => animation.cancel());
        icon.animate([0, -34, 0, -14, 0, -5, 0].map((y, i) => ({
          transform: `translateY(${y}px) rotate(${i * 60}deg)`,
          offset: [0, .25, .5, .66, .82, .91, 1][i],
          easing: i % 2 ? "ease-in" : "ease-out",
        })), 950);
      }}>
      <svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="#ef965d" />
        <path d="M10 0v20M0 10h20M3 3Q9 10 3 17M17 3Q11 10 17 17" fill="none" stroke="#422614" strokeWidth="1.3" transform="rotate(28 10 10)" />
      </svg>
    </button>
  );
}
