export function Logo() {
  return (
    <>
      <img src="./mark.svg" alt="" width="36" height="36" />
      <span>Quản trị mạng</span>
    </>
  )
}

export function Tick({ label }: { label?: string }) {
  return (
    <svg
      className="tick"
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path
        d="M5 12.6l4.6 4.6L19 7.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
