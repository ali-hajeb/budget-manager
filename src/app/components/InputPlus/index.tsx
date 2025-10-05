import { Button, Grid, Group, Input, TextInput } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { JSX, useState } from 'react';

export interface IInputPlusProps {
    lable?: string;
    placeholder?: string;
    source: string;
    updateListHandler?: (value: string, source: string) => void;
    button?: string | JSX.Element;
}

export default function InputPlus({source, lable, updateListHandler, placeholder, button}: IInputPlusProps): JSX.Element {
    const [value, setValue] = useState<string>('');

    const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.currentTarget.value);
    }

    const addButtonHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (updateListHandler) {
            updateListHandler(value, source);
        }
        setValue('');
    }

    return (
    <Grid>
            <Grid.Col span={10}>
                <TextInput
                    label={lable}
                    placeholder={placeholder}
                    value={value}
                    onChange={inputChangeHandler}
                />
            </Grid.Col>
            <Grid.Col span={2}>
                <Button variant='filled' onClick={addButtonHandler}>{button || <IconPlus size={20} color='white' />}</Button>
            </Grid.Col>
    </Grid>);
}
