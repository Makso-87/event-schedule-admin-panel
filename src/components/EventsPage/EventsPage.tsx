import React from 'react';
import classes from './EventsPage.module.scss';
import { LeftSideBar } from '../LeftSideBar/LeftSideBar';
import { Wrap } from '../Wrap/Wrap';
import { EventsList } from '../EventsList/EventsList';
import { Outlet, useMatch } from 'react-router-dom';
import { ROUTE_EVENT_PAGE, ROUTE_EVENTS_PAGE, ROUTE_NEW_EVENT_PAGE } from '../../constants';

export const EventsPage = () => {
    const eventRoute = useMatch(`${ROUTE_EVENTS_PAGE}/${ROUTE_EVENT_PAGE}`);
    const newEventRoute = useMatch(`${ROUTE_EVENTS_PAGE}/${ROUTE_NEW_EVENT_PAGE}`);

    return (
        <div className={classes.EventsPage}>
            <Wrap>
                <div className={classes.LeftSide}>
                    <LeftSideBar />
                </div>

                <div className={classes.RightSide}>{eventRoute || newEventRoute ? <Outlet /> : <EventsList />}</div>
            </Wrap>
        </div>
    );
};
