import { useEffect, useState } from 'react';

// Client-only state (like cookies or the pre-hydration theme script) can differ
// from the server render. Gate rendering on this until after the first client
// commit to avoid hydration mismatches.
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  // Intentional: this must differ between the server render and the first
  // client render to avoid masking real hydration mismatches elsewhere.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  return mounted;
}
