'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';

/**
 * ThemeProvider — UI_SPECIFICATION.md §4 (theme application flow)
 *
 * Mounts once at the root. Hydrates theme from localStorage, subscribes
 * to OS preference changes, applies data-* attributes to <html>.
 *
 * Renders children unchanged — theme is applied via CSS variables.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useThemeStore((s) => s.hydrate);

  useEffect(() => {
    const unsubscribe = hydrate();
    return unsubscribe;
  }, [hydrate]);

  return <>{children}</>;
}
