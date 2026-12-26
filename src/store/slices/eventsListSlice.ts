import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IEvent, IEventsState, IEventsListOptions } from '../../interfaces';
import { RootState } from '../store';

const initialState: IEventsState = {
    events: [],
    options: {
        search: '',
        categoryIds: [],
        dateFrom: null,
        dateTo: null,
        sort: null,
        page: 1,
        pageSize: 10,
    },
};

export const eventsListSlice = createSlice({
    name: 'eventsList',
    initialState,
    reducers: {
        setEvents: (state, action: PayloadAction<IEvent[]>) => {
            state.events = action.payload;
        },
        updateEventsListOptions: (state, action: PayloadAction<Partial<IEventsListOptions>>) => {
            Object.assign(state.options, action.payload);
        },
    },
});

export const { setEvents, updateEventsListOptions } = eventsListSlice.actions;

export const selectEvents = (state: RootState) => state.eventsList.events;

export default eventsListSlice.reducer;
