import React, { FC } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader } from '@mantine/core';
import { TProps } from '../../types';
import { AUTH_TOKEN_TEXT, ROUTE_LOGIN } from '../../constants';
import { useAppSelector } from '../../hooks/redux-toolkit-hooks';
import { EResponseStatus } from '../../enums';

export const RequireAuth: FC<TProps> = ({ children }) => {
    const { user, status } = useAppSelector((state) => state.user);
    const location = useLocation();

    if (
        status === EResponseStatus.Loading ||
        (status === EResponseStatus.Default && localStorage.getItem(AUTH_TOKEN_TEXT))
    ) {
        return <Loader />;
    }

    if (!user) {
        // Перенаправляем на /getAuthToken, сохраняя текущий путь для редиректа после входа
        return <Navigate to={ROUTE_LOGIN} state={{ from: location }} replace />;
    }

    return children;
};
