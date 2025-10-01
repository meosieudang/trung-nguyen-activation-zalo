import { useMemo } from 'react';
import { useParams as _useParams } from 'zmp-ui';

// ----------------------------------------------------------------------

export function useParams() {
    const params = _useParams();

    return useMemo(() => params, [params]);
}
