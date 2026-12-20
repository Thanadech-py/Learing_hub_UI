// Lightweight inline SVG icons aligned with the unified 1.5px stroke set.
export default function SubjectIcon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className: 'ui-icon',
  };

  const icons = {
    atom: (
      <svg {...common}>
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
    sigma: (
      <svg {...common}>
        <path d="M18 5H6l6 7-6 7h12" />
      </svg>
    ),
    matrix: (
      <svg {...common}>
        <path d="M7 4H4v16h3" />
        <path d="M17 4h3v16h-3" />
        <circle cx="9.5" cy="9" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="9" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="9.5" cy="15" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="15" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
    code: (
      <svg {...common}>
        <path d="M8 7l-5 5 5 5" />
        <path d="M16 7l5 5-5 5" />
        <path d="M13.5 4l-3 16" />
      </svg>
    ),
    force: (
      <svg {...common}>
        <circle cx="6" cy="18" r="2" />
        <path d="M7.5 16.5L19 5" />
        <path d="M13 5h6v6" />
        <path d="M8 18h12" />
        <path d="M6 16V4" />
      </svg>
    ),
    beam: (
      <svg {...common}>
        <path d="M5 5h14" />
        <path d="M5 19h14" />
        <path d="M12 5v14" />
        <path d="M5 8h4M15 8h4M5 16h4M15 16h4" />
      </svg>
    ),
  };

  return icons[name] ?? null;
}
