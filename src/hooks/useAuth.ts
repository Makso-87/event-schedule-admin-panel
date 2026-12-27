import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getPathFrom } from '../utils/getPathFrom';
import { getUser } from '../api/getUser';
import { getAuthToken } from '../api/getAuthToken';
import { IAuthError, ILoginData, ILoginResponseData } from '../interfaces';
import { AUTH_TOKEN_TEXT, ROUTE_LOGIN } from '../constants';
import { useAppDispatch, useAppSelector } from './redux-toolkit-hooks';
import { setUser } from '../store/slices/userSlice';
import { EResponseStatus } from '../enums';
import { client } from '../apollo/client';

const normalizeAuthError = ({ message }: Error): IAuthError => ({
    message: ['jwt expired', 'jwt expiried'].includes(message.trim().toLowerCase())
        ? 'Ваша сессия устарела. Пожалуйста, авторизуйтесь снова.'
        : message,
});

export const useAuth = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const from = getPathFrom(location);
    const currentUser = useAppSelector((state) => state.user.user);
    const userStatus = useAppSelector((state) => state.user.status);
    const dispatch = useAppDispatch();
    const fetchUser = useCallback(async () => {
        dispatch(setUser({ user: null, errors: [], status: EResponseStatus.Loading }));
        const { user, errors } = await getUser();
        const serializableErrors = errors.map(normalizeAuthError);

        if (!user && !serializableErrors.length) {
            serializableErrors.push({ message: 'Не удалось получить данные пользователя' });
        }

        const status = user ? EResponseStatus.Success : EResponseStatus.Error;
        dispatch(setUser({ user, errors: serializableErrors, status }));

        return { status, errors: serializableErrors };
    }, [dispatch]);

    const checkTokenAndFetchUser = useCallback(async () => {
        const token = localStorage.getItem(AUTH_TOKEN_TEXT);

        if (token && !currentUser && userStatus === EResponseStatus.Default) {
            const { status } = await fetchUser();

            if (status === EResponseStatus.Success && location.pathname === ROUTE_LOGIN) {
                navigate(from, { replace: true });
            }
        }
    }, [currentUser, userStatus, fetchUser, from, location.pathname, navigate]);

    const login = async (loginData: ILoginData): Promise<ILoginResponseData> => {
        const { token, errors } = await getAuthToken(loginData);

        if (token) {
            localStorage.setItem(AUTH_TOKEN_TEXT, token);
            const response = await fetchUser();

            if (response.status === EResponseStatus.Error) {
                localStorage.removeItem(AUTH_TOKEN_TEXT);
            }

            return response;
        }

        return {
            status: EResponseStatus.Error,
            errors: errors?.map(normalizeAuthError) ?? [],
        };
    };

    const logout = () => {
        localStorage.removeItem(AUTH_TOKEN_TEXT);
        dispatch(setUser({ user: null, errors: [], status: EResponseStatus.Default }));
        client.resetStore();
        navigate(ROUTE_LOGIN, { replace: true });
    };

    return {
        login,
        logout,
        checkTokenAndFetchUser,
    };
};
