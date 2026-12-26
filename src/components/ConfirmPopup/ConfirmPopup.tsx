import React, { ReactElement } from 'react';
import classes from './ConfirmPopup.module.scss';
import { Button, Popover } from '@mantine/core';

export const ConfirmPopup = ({
    layout,
    target,
    opened,
    successClickHandler,
    cancelClickHandler,
    title,
    text,
    buttonSuccessText,
    buttonCancelText,
}: {
    layout?: boolean;
    target?: ReactElement;
    opened?: boolean;
    title?: string;
    text?: string;
    buttonSuccessText?: string;
    buttonCancelText?: string;
    successClickHandler?: () => void;
    cancelClickHandler?: () => void;
}) => {
    const popup = (
        <div className={`${classes.ConfirmPopup} ${target ? classes.InPopover : ''}`}>
            {title ? <h3 className={classes.Title}>{title}</h3> : null}
            {text ? <p className={classes.Text}>{text}</p> : null}

            <div className={classes.Buttons}>
                <Button data-autofocus variant='default' onClick={cancelClickHandler} className={classes.Button}>
                    {buttonCancelText}
                </Button>

                <Button onClick={successClickHandler} className={classes.Button}>
                    {buttonSuccessText}
                </Button>
            </div>
        </div>
    );

    if (target) {
        return (
            <Popover
                opened={opened}
                onChange={(nextOpened) => {
                    if (!nextOpened) cancelClickHandler?.();
                }}
                position='bottom-end'
                width={420}
                withinPortal
                trapFocus
                returnFocus
                shadow='md'
                styles={{ dropdown: { padding: 0, maxWidth: 'calc(100vw - 24px)' } }}
            >
                <Popover.Target>{target}</Popover.Target>
                <Popover.Dropdown>{popup}</Popover.Dropdown>
            </Popover>
        );
    }

    return layout ? <div className={classes.ConfirmPopupLayout}>{popup}</div> : popup;
};
