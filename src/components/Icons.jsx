/**
 * Crisp architectural inline SVG icons unified for dark monochrome surfaces.
 * Avoids external icon-font dependencies and keeps strokes optical-weight balanced.
 */

const strokeProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function ExternalIcon(props) {
  return (
    <svg {...strokeProps} width="14" height="14" {...props}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function ArrowIcon(props) {
  return (
    <svg {...strokeProps} width="16" height="16" {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ChevronIcon(props) {
  return (
    <svg {...strokeProps} width="14" height="14" {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function PlayIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      width="18"
      height="18"
      {...props}
    >
      <path d="M8.5 5.75v12.5L19 12 8.5 5.75Z" />
    </svg>
  );
}

export function DownloadIcon(props) {
  return (
    <svg {...strokeProps} width="15" height="15" {...props}>
      <path d="M12 4v11" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...strokeProps} width="11" height="11" {...props}>
      <path d="m4.5 12.5 5 5 10-10" />
    </svg>
  );
}

export function AlertIcon(props) {
  return (
    <svg {...strokeProps} width="11" height="11" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16.25h.01" />
    </svg>
  );
}

export function DiscIcon(props) {
  return (
    <svg {...strokeProps} width="14" height="14" {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.25" />
    </svg>
  );
}

/** Crisp geometric brand marks for streaming and social channels. */
export function PlatformIcon({ kind, ...props }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    width: 20,
    height: 20,
    ...props,
  };

  if (kind === 'spotify') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M7.5 9.6c3.2-.9 6.6-.6 9.3.9" />
        <path d="M8.3 12.6c2.6-.7 5.4-.4 7.6.8" />
        <path d="M9.1 15.5c2-.4 4.1-.2 5.9.7" />
      </svg>
    );
  }

  if (kind === 'appleMusic' || kind === 'apple') {
    return (
      <svg {...common}>
        <path d="M9.5 17.5V7.2l8-1.7v10.3" />
        <path d="M9.5 10.7l8-1.7" />
        <circle cx="7.5" cy="17.5" r="2" />
        <circle cx="15.5" cy="15.8" r="2" />
      </svg>
    );
  }

  if (kind === 'audiomack') {
    return (
      <svg {...common}>
        <path d="M3.5 14.5h2l1.8-5 2.4 8 2.6-11 2.4 10 2-4.5 1.8 2.5h2" />
      </svg>
    );
  }

  if (kind === 'youtube') {
    return (
      <svg {...common}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.8" />
        <path d="M10.2 9.4 15.2 12l-5 2.6V9.4Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === 'instagram') {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === 'facebook') {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <path d="M13.5 20.5v-7h2.2l.4-2.5h-2.6V9.5c0-.8.3-1.4 1.4-1.4h1.3V5.9c-.4-.1-1.1-.2-1.8-.2-2 0-3.4 1.2-3.4 3.4V11H8.8v2.5H11v7" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M3.5 12h17" />
    </svg>
  );
}
