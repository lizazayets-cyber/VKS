export function IconEvents() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M2 3h14v2H2V3zm0 5h14v2H2V8zm0 5h14v2H2v-2z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function IconMetrics() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M3 14h3V7H3v7zm5 0h3V4H8v10zm5 0h3v-4h-3v4z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function IconWaf() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M9 1.5L3 4v4.5c0 4.14 2.56 8.01 6 9 3.44-.99 6-4.86 6-9V4L9 1.5z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function IconCertificates() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M4 2h10c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1V3c0-.55.45-1 1-1zm1 2v2h8V4H5zm0 4v1.5h5V8H5zm0 3v1.5h8V11H5z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function IconNetwork() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9s3.36 7.5 7.5 7.5 7.5-3.36 7.5-7.5S13.14 1.5 9 1.5zM8.25 15.44C5.33 15.06 3 12.54 3 9.5c0-.47.06-.93.16-1.37L6.75 11.7V12.45c0 .83.67 1.5 1.5 1.5v1.49zm5.17-2.39c-.19-.7-.82-1.2-1.57-1.2h-.75V9.75c0-.41-.34-.75-.75-.75H5.25V7.5h1.5c.41 0 .75-.34.75-.75V5.25h1.5c.83 0 1.5-.67 1.5-1.5v-.31A6.012 6.012 0 0115 9c0 1.53-.58 2.93-1.58 4.05z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path
        d="M4.5 6L8 9.5L11.5 6"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconChevronUp({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path
        d="M4.5 10L8 6.5L11.5 10"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M12.5 11h-.79l-.28-.27A6.471 6.471 0 0013 6.5 6.5 6.5 0 106.5 13c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L17.49 16l-4.99-5zm-6 0C4.01 11 2 8.99 2 6.5S4.01 2 6.5 2 11 4.01 11 6.5 8.99 11 6.5 11z"
        fill="currentColor"
        fillOpacity="0.5"
      />
    </svg>
  );
}

export function IconMoreVert() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="6" r="1.5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="12" cy="18" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function IconCollapse() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M11.5 9L7 5.5v7l4.5-3.5z"
        fill="currentColor"
        fillOpacity="0.5"
      />
    </svg>
  );
}

export function IconStatusDot({ color = '#36AC50', size = 8 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <circle cx={size / 2} cy={size / 2} r={size / 2} fill={color} />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="#4CAF50" />
      <path
        d="M8 12.5l-3-3 1-1 2 2 5-5 1 1-6 6z"
        fill="white"
      />
    </svg>
  );
}
