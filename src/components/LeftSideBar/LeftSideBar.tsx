import React from 'react';
import { Link, matchPath, useLocation } from 'react-router-dom';
import classes from './LeftSideBar.module.scss';
import { leftSideBarItems } from '../../constants';
import cn from 'classnames';

export const LeftSideBar = () => {
    const location = useLocation();

    return (
        <div className={classes.LeftSideBar}>
            <ul className={classes.List}>
                {leftSideBarItems.map((item) => {
                    const active = Boolean(matchPath({ path: item.redirectRoute, end: false }, location.pathname));
                    const listItemClasses = cn(classes.ListItem, {
                        [classes.Active]: active,
                    });

                    return (
                        <li key={item.redirectRoute} className={listItemClasses}>
                            <Link
                                to={item.redirectRoute}
                                className={classes.Link}
                                aria-current={active ? 'page' : undefined}
                            >
                                {' '}
                                {item.name}{' '}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};
