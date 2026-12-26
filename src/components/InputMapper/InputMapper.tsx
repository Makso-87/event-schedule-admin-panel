import React from 'react';
import { ColorInput, Select, Textarea, TextInput } from '@mantine/core';
import { DatePickerInput, TimeInput } from '@mantine/dates';
import '@mantine/dates/styles.css';
import classes from './InputMapper.module.scss';
import { IInput } from '../../interfaces';
import { EInputType } from '../../enums';
import { getDateObject } from '../../utils/getDateObject';

export const InputMapper = ({
    input,
    handler,
    value,
    categoriesSelectData,
}: {
    input: IInput;
    handler: (value: string) => void;
    value: string;
    categoriesSelectData?: string[];
}) => {
    const { label, placeholder, name, defaultValue, type, required } = input;

    const inputMap = {
        [EInputType.Text]: (
            <TextInput
                name={name}
                label={label}
                placeholder={placeholder}
                value={value ?? defaultValue}
                onChange={(event) => handler(event.currentTarget.value)}
                required={required}
                className={classes.Input}
            />
        ),
        [EInputType.TextArea]: (
            <Textarea
                name={name}
                label={label}
                placeholder={placeholder}
                value={value ?? defaultValue}
                onChange={(event) => handler(event.currentTarget.value)}
                required={required}
                className={classes.Input}
            />
        ),
        [EInputType.Date]: (
            <DatePickerInput
                name={name}
                label={label}
                placeholder={placeholder}
                onChange={(date) => handler(date ?? '')}
                firstDayOfWeek={0}
                highlightToday={true}
                locale={'ru'}
                value={value}
                valueFormatter={({ date }) => {
                    if (date) {
                        const dateObject = getDateObject(date as string);
                        return dateObject.toLocaleDateString();
                    }

                    return '';
                }}
                required={required}
                className={classes.Input}
            />
        ),
        [EInputType.Time]: (
            <TimeInput
                name={name}
                label={label}
                value={value}
                onChange={(event) => handler(event.currentTarget.value)}
                required={required}
                className={classes.Input}
            />
        ),
        [EInputType.Color]: (
            <ColorInput
                name={name}
                label={label}
                placeholder={placeholder}
                value={value}
                onChange={handler}
                required={required}
                className={classes.Input}
            />
        ),
        [EInputType.Select]: (
            <Select
                name={name}
                label={label}
                value={value}
                placeholder={placeholder}
                data={categoriesSelectData}
                onChange={(selected) => handler(selected ?? '')}
                required={required}
                className={classes.Input}
            />
        ),
    };

    return inputMap[type];
};
