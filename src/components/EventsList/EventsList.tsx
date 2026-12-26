import React, { FC, useEffect, useState } from 'react';
import { useQuery } from '@apollo/client';
import { useDebouncedValue } from '@mantine/hooks';
import { DateInput } from '@mantine/dates';
import '@mantine/dates/styles.css';
import 'dayjs/locale/ru';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useNavigate } from 'react-router-dom';
import {
    ActionIcon,
    Alert,
    Button,
    CloseButton,
    Group,
    Loader,
    MultiSelect,
    Pagination,
    Select,
    Table,
    Text,
    TextInput,
} from '@mantine/core';
import { AiFillDelete, AiFillEdit, AiOutlineArrowDown, AiOutlineArrowUp } from 'react-icons/ai';
import cn from 'classnames';
import classes from './EventsList.module.scss';
import { IEvent } from '../../interfaces';
import {
    CategoriesDocument,
    CategoriesQuery,
    EventSortField,
    SearchEventsDocument,
    SearchEventsQuery,
    SearchEventsQueryVariables,
    SortDirection,
} from '../../generated/graphql';
import { getDateRangeString } from '../../utils/getDateRangeString';
import { NEW_EVENT_TEXT_BUTTON, ROUTE_EVENT, ROUTE_NEW_EVENT_PAGE } from '../../constants';
import { ConfirmPopup } from '../ConfirmPopup/ConfirmPopup';
import { deleteEvents } from '../../api/deleteEvents';
import { setEvents, updateEventsListOptions } from '../../store/slices/eventsListSlice';
import { useAppDispatch, useAppSelector } from '../../hooks/redux-toolkit-hooks';

dayjs.extend(customParseFormat);

const parseFilterDate = (value: string): string | null => {
    const date = dayjs(value, 'DD.MM.YYYY', true);
    return date.isValid() ? date.format('YYYY-MM-DD') : null;
};

const PAGE_SIZES = ['10', '25', '50', '100'].map((value) => ({ value, label: `${value} / страница` }));
const SORT_COLUMNS = [
    { value: EventSortField.StartDate, label: 'Дата и время проведения' },
    { value: EventSortField.Name, label: 'Название' },
    { value: EventSortField.Category, label: 'Категория' },
    { value: EventSortField.Place, label: 'Место проведения' },
];

export const EventsList: FC = () => {
    const dispatch = useAppDispatch();
    const { search, categoryIds, dateFrom, dateTo, sort, page, pageSize } = useAppSelector(
        (state) => state.eventsList.options,
    );
    const [debouncedSearch] = useDebouncedValue(search.trim(), 300);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');
    const [categorySearch, setCategorySearch] = useState('');
    const waitingForSearch = search.trim() !== debouncedSearch;
    const [result, setResult] = useState<SearchEventsQuery['searchEvents'] | null>(null);

    const { data: categoriesData, error: categoriesError } = useQuery<CategoriesQuery>(CategoriesDocument);
    const { data, loading, error, refetch } = useQuery<SearchEventsQuery, SearchEventsQueryVariables>(
        SearchEventsDocument,
        {
            variables: {
                filter: { search: debouncedSearch || null, categoryIds, dateFrom, dateTo },
                sort,
                pagination: { skip: (page - 1) * pageSize, take: pageSize },
            },
            skip: waitingForSearch,
            fetchPolicy: 'network-only',
            notifyOnNetworkStatusChange: true,
        },
    );
    const events = result?.events ?? [];
    const total = result?.total ?? 0;
    const totalPages = result?.totalPages ?? 0;
    const applyingResult = !error && !waitingForSearch && !!data?.searchEvents && data.searchEvents !== result;
    const controlsDisabled = loading || deleting || applyingResult;
    const isBusy = controlsDisabled || waitingForSearch;

    useEffect(() => {
        if (loading || waitingForSearch || error || !data?.searchEvents) return;
        const nextResult = data.searchEvents;
        const lastPage = Math.max(1, nextResult.totalPages);
        if (page > lastPage) {
            dispatch(updateEventsListOptions({ page: lastPage }));
            return;
        }
        setResult(nextResult);
    }, [loading, waitingForSearch, error, data, page, dispatch]);

    const [showConfirmDeletePopup, setShowConfirmDeletePopup] = useState<string | null>(null);

    const navigate = useNavigate();

    const goToEventPage = (id: string): void => {
        dispatch(setEvents(events as IEvent[]));
        navigate(`${ROUTE_EVENT}/${id}`);
    };

    const goToNewEventPage = () => {
        navigate(ROUTE_NEW_EVENT_PAGE);
    };

    const changeSort = (field: EventSortField) => {
        const nextSort =
            sort?.field !== field
                ? { field, direction: SortDirection.Asc }
                : sort.direction === SortDirection.Asc
                  ? { field, direction: SortDirection.Desc }
                  : null;
        dispatch(updateEventsListOptions({ sort: nextSort, page: 1 }));
    };

    const resetFilters = () => {
        setCategorySearch('');
        dispatch(
            updateEventsListOptions({
                search: '',
                categoryIds: [],
                dateFrom: null,
                dateTo: null,
                sort: null,
                page: 1,
            }),
        );
    };

    const deleteEvent = async (id: string) => {
        if (deleting) return;
        setDeleting(true);
        setDeleteError('');
        setShowConfirmDeletePopup(null);
        try {
            const response = await deleteEvents([id]);
            if (response.errors?.length || !response.data?.deleteEvents) {
                throw new Error(response.errors?.[0]?.message ?? 'Не удалось удалить событие');
            }
            setShowConfirmDeletePopup(null);
            await refetch();
        } catch (error) {
            setDeleteError(error instanceof Error ? error.message : 'Не удалось удалить событие');
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className={classes.EventsList}>
            <h1 className={classes.Title}>События</h1>

            <Button size='xs' onClick={goToNewEventPage} className={classes.NewEventButton}>
                {NEW_EVENT_TEXT_BUTTON}
            </Button>

            <Group align='flex-end' mb='md'>
                <TextInput
                    label='Поиск'
                    placeholder='Название или место проведения'
                    value={search}
                    disabled={controlsDisabled}
                    rightSection={
                        search ? (
                            <CloseButton
                                aria-label='Очистить поиск'
                                disabled={controlsDisabled}
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => dispatch(updateEventsListOptions({ search: '', page: 1 }))}
                            />
                        ) : null
                    }
                    rightSectionPointerEvents='all'
                    onChange={(event) => {
                        dispatch(updateEventsListOptions({ search: event.currentTarget.value, page: 1 }));
                    }}
                    style={{ flex: '1 1 240px' }}
                />
                <MultiSelect
                    label='Категория'
                    miw={211}
                    searchValue={categorySearch}
                    onSearchChange={setCategorySearch}
                    styles={{
                        inputField:
                            categoryIds.length > 0
                                ? {
                                      flex: '0 0 auto',
                                      minWidth: '1ch',
                                      width: `${Math.max(1, categorySearch.length + 1)}ch`,
                                  }
                                : undefined,
                    }}
                    placeholder={categoryIds.length === 0 ? 'Все категории' : undefined}
                    data={(categoriesData?.categories ?? []).map(({ id, name }) => ({ value: id, label: name }))}
                    value={categoryIds}
                    disabled={controlsDisabled}
                    onChange={(value) => {
                        dispatch(updateEventsListOptions({ categoryIds: value, page: 1 }));
                    }}
                    clearable
                    clearButtonProps={{ 'aria-label': 'Сбросить категории', 'aria-hidden': false, tabIndex: 0 }}
                    searchable
                />
                <DateInput
                    label='Дата с'
                    dateParser={parseFilterDate}
                    placeholder='ДД.ММ.ГГГГ'
                    valueFormat='DD.MM.YYYY'
                    locale='ru'
                    value={dateFrom}
                    maxDate={dateTo ?? undefined}
                    onChange={(value) => dispatch(updateEventsListOptions({ dateFrom: value, page: 1 }))}
                    disabled={controlsDisabled}
                    clearable
                    clearButtonProps={{ 'aria-label': 'Сбросить начальную дату' }}
                />
                <DateInput
                    label='Дата по'
                    dateParser={parseFilterDate}
                    placeholder='ДД.ММ.ГГГГ'
                    valueFormat='DD.MM.YYYY'
                    locale='ru'
                    value={dateTo}
                    minDate={dateFrom ?? undefined}
                    onChange={(value) => dispatch(updateEventsListOptions({ dateTo: value, page: 1 }))}
                    disabled={controlsDisabled}
                    clearable
                    clearButtonProps={{ 'aria-label': 'Сбросить конечную дату' }}
                />
                <Button variant='default' disabled={controlsDisabled} onClick={resetFilters}>
                    Сбросить фильтры
                </Button>
            </Group>
            {categoriesError && (
                <Alert color='red' mb='sm'>
                    Не удалось загрузить категории.
                </Alert>
            )}
            {deleteError && (
                <Alert color='red' mb='sm'>
                    {deleteError}
                </Alert>
            )}
            {error && (
                <Alert color='red' mb='sm'>
                    Не удалось загрузить события: {error.message}
                    <Button
                        variant='subtle'
                        size='xs'
                        disabled={isBusy}
                        onClick={() => refetch().catch((): void => {})}
                    >
                        Повторить загрузку
                    </Button>
                </Alert>
            )}

            <div className={classes.TableContainer} aria-busy={isBusy}>
                <div {...(isBusy ? { inert: '' } : {})}>
                    <Table.ScrollContainer minWidth={900}>
                        <Table className={classes.EventsListTable}>
                            <Table.Thead>
                                <Table.Tr>
                                    {SORT_COLUMNS.map(({ value, label }) => {
                                        const active = sort?.field === value;
                                        const ascending = active && sort.direction === SortDirection.Asc;
                                        const Icon = ascending ? AiOutlineArrowUp : AiOutlineArrowDown;
                                        const nextAction = !active
                                            ? 'По возрастанию'
                                            : ascending
                                              ? 'По убыванию'
                                              : 'Сбросить сортировку';
                                        return (
                                            <Table.Th
                                                key={value}
                                                aria-sort={active ? (ascending ? 'ascending' : 'descending') : 'none'}
                                            >
                                                <div className={classes.SortHeader}>
                                                    <span>{label}</span>
                                                    <ActionIcon
                                                        className={classes.SortArrow}
                                                        size={28}
                                                        variant={active ? 'light' : 'subtle'}
                                                        color={active ? 'blue' : 'gray'}
                                                        aria-label={`Сортировка: ${label}`}
                                                        aria-pressed={active}
                                                        title={`${label}: ${nextAction}`}
                                                        disabled={controlsDisabled}
                                                        onClick={() => changeSort(value)}
                                                    >
                                                        <Icon size={18} aria-hidden='true' />
                                                    </ActionIcon>
                                                </div>
                                            </Table.Th>
                                        );
                                    })}
                                    <Table.Th>Пост</Table.Th>
                                    <Table.Th>Подробнее</Table.Th>
                                    <Table.Th>Дата создания</Table.Th>
                                    <Table.Th></Table.Th>
                                </Table.Tr>
                            </Table.Thead>

                            <Table.Tbody>
                                {result && events.length === 0 ? (
                                    <Table.Tr>
                                        <Table.Td colSpan={8}>События не найдены</Table.Td>
                                    </Table.Tr>
                                ) : events.length ? (
                                    events.map((event) => {
                                        const {
                                            startDate,
                                            startTime,
                                            endTime,
                                            name,
                                            place,
                                            lent,
                                            url,
                                            id,
                                            category,
                                            createdAt,
                                        } = event;

                                        return (
                                            <Table.Tr key={id}>
                                                <Table.Td>{`${getDateRangeString({ startDate, startTime, endTime })}`}</Table.Td>
                                                <Table.Td>{name}</Table.Td>
                                                <Table.Td>{category.name}</Table.Td>
                                                <Table.Td>{place}</Table.Td>
                                                <Table.Td>{lent ?? ''}</Table.Td>
                                                <Table.Td>
                                                    {url ? (
                                                        <a href={url} target='_blank' rel='noreferrer'>
                                                            {url}
                                                        </a>
                                                    ) : (
                                                        ''
                                                    )}
                                                </Table.Td>
                                                <Table.Td>{new Date(createdAt).toLocaleDateString('ru-RU')}</Table.Td>
                                                <Table.Td>
                                                    <ActionIcon
                                                        size='lg'
                                                        variant='default'
                                                        aria-label={`Редактировать событие «${name}»`}
                                                        disabled={isBusy}
                                                        className={cn(
                                                            classes.ActionIconButton,
                                                            classes.EditEventButton,
                                                        )}
                                                        onClick={() => goToEventPage(id)}
                                                    >
                                                        <AiFillEdit size='24' className={classes.Icon} />
                                                    </ActionIcon>

                                                    <ConfirmPopup
                                                        opened={showConfirmDeletePopup === id}
                                                        target={
                                                            <ActionIcon
                                                                size='lg'
                                                                variant='default'
                                                                aria-label={`Удалить событие «${name}»`}
                                                                disabled={isBusy}
                                                                className={cn(
                                                                    classes.ActionIconButton,
                                                                    classes.DeleteEventButton,
                                                                )}
                                                                onClick={() => setShowConfirmDeletePopup(id)}
                                                            >
                                                                <AiFillDelete size='24' className={classes.Icon} />
                                                            </ActionIcon>
                                                        }
                                                        title={'Вы действительно хотите удалить событие?'}
                                                        text={`"${name}"`}
                                                        buttonSuccessText='Да'
                                                        buttonCancelText='Нет'
                                                        successClickHandler={() => deleteEvent(id)}
                                                        cancelClickHandler={() => setShowConfirmDeletePopup(null)}
                                                    />
                                                </Table.Td>
                                            </Table.Tr>
                                        );
                                    })
                                ) : null}
                            </Table.Tbody>
                        </Table>
                    </Table.ScrollContainer>
                </div>
                {isBusy && (
                    <div className={classes.LoadingOverlay} role='status' aria-label='Загрузка событий'>
                        <Loader />
                    </div>
                )}
            </div>

            <Group justify='space-between' mt='md'>
                <Group align='flex-end'>
                    {totalPages > 0 && (
                        <Pagination
                            total={totalPages}
                            value={page}
                            onChange={(value) => dispatch(updateEventsListOptions({ page: value }))}
                            disabled={isBusy}
                        />
                    )}
                    <Select
                        aria-label='Количество событий на странице'
                        styles={{ input: { height: 32, minHeight: 32 } }}
                        data={PAGE_SIZES}
                        value={String(pageSize)}
                        disabled={controlsDisabled}
                        onChange={(value) => {
                            if (value) {
                                dispatch(updateEventsListOptions({ pageSize: Number(value), page: 1 }));
                            }
                        }}
                        allowDeselect={false}
                        w={160}
                    />
                </Group>
                <Text size='sm' c='dimmed' aria-live='polite' ml='auto'>
                    {result ? `Всего событий: ${total}` : isBusy ? 'Загрузка событий…' : 'События не загружены'}
                </Text>
            </Group>
        </div>
    );
};
