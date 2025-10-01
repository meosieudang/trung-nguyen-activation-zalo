import { useMemo } from 'react';
import { useLocation } from 'zmp-ui';

// ----------------------------------------------------------------------

export function usePathname() {
    const { pathname } = useLocation();

    return useMemo(() => pathname, [pathname]);
}
