import { Location } from 'react-router';
import { ROUTE_ROOT } from '../constants';

export const getPathFrom = (location: Location): string => {
    const { pathname } = location.state?.from ?? {};

    return pathname ?? ROUTE_ROOT;
};
