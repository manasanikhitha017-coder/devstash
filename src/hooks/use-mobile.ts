import * as React from "react"

// Below md (768px) the sidebar becomes a drawer; from 768px up it is the inline sidebar.
const MOBILE_BREAKPOINT = 768

// shadcn's stock hook sets state inside an effect, which the react-hooks lint
// rule rejects; useSyncExternalStore subscribes to the same media query cleanly.
function subscribe(callback: () => void) {
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
  mql.addEventListener("change", callback)
  return () => mql.removeEventListener("change", callback)
}

function getSnapshot() {
  return window.innerWidth < MOBILE_BREAKPOINT
}

// Server render assumes desktop; the client corrects it right after hydration.
function getServerSnapshot() {
  return false
}

export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
