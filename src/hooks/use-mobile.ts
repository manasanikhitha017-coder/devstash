import * as React from "react"

// Below the lg breakpoint (1024px) the sidebar is a drawer, per the responsive table in
// context/project-overview.md (tablet and mobile both use the drawer).
const MOBILE_BREAKPOINT = 1024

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
