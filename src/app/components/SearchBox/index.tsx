'use client'
import React, { useState } from 'react';
import { Box, Button, Flex, Grid, Group, TextInput } from '@mantine/core';
import { IBudget } from '@/app/lib/models/budget';
import ComboBox from '../Combobox';
import { IconPlus, IconZoom } from '@tabler/icons-react';
import { Categories } from '@/app/pages/BudgetListPage';
import { CategoryType } from '@/app/types/data';
import axios from 'axios';


export interface SearchBoxProps {
    filterFields: Record<string, string>
    searchHandler: (search: Record<string, string | number | object>) => void;
}

export default function SearchBox({filterFields, searchHandler}: SearchBoxProps) {
    const [searchStr, setSearchStr] = useState<string>('');
    const [filter, setFilter] = useState<string | null>(null);
    const fields = Object.values(filterFields);

    const onSearchHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const field = Object.keys(filterFields).find((key: string) => filterFields[key] === filter);
        if (field) {
            const search = {[field]: searchStr};
            searchHandler(search);
        }
    }

    const onResetHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setSearchStr('');
        setFilter(null)
        searchHandler({noFilter: 1});
    }

    return (
        <Flex
            direction={{ base: 'column', sm: 'row' }}
            gap={{ base: 'sm', sm: 'lg' }}
            // justify={{ sm: 'space-between' }}
            align={{base: 'stretch', sm: 'center'}}>
            <Box style={{flexGrow: 4}}>
                <TextInput
                    placeholder='متن جستجو'
                    value={searchStr}
                    onChange={(e) => setSearchStr(e.currentTarget.value)} />
            </Box>
            <Box style={{flexGrow: 1}}>
                <ComboBox items={fields} placeholder='نوع فیلتر' value={filter} setValue={setFilter} />
            </Box>
            <Group>
                <Button onClick={onSearchHandler} ><IconZoom size={20} color='white' /></Button>
                <Button onClick={onResetHandler} variant='subtle'>بازنشانی</Button>
            </Group>
        </Flex>
    );
}
