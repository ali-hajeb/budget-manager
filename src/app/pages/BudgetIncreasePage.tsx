'use client'
import { Autocomplete, Box, Button, Container, Grid, Group, Input, NumberInput, Select, Text, TextInput } from "@mantine/core";
import React, { useMemo, useState } from "react";
import useLoadCategory from "../hooks/useLoadCategory";
import DescriptionBox from "../components/DescriptionBox";
// import { IBudget, IBudgetDescItem } from "../lib/models/budget";
import axios from "axios";
import { ICategory } from "../lib/models/category";
// import { DatePicker } from "zaman";
import inputStyles from './input.module.css';
import { shamsi } from "../utils/date";
import { IconCalendar, IconCheck, IconExclamationCircle } from "@tabler/icons-react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import { useDisclosure } from "@mantine/hooks";
import { useLiveQuery } from "dexie-react-hooks";
import { db, IBudget, IBudgetDescItem } from "../utils/db";
import { createBudget } from "../lib/database/budget";

interface IButtonState {
    color: string | undefined; 
    icon: React.ReactNode | undefined;
}
export interface BudgetPageProps {
    action: boolean;
    _source?: string;
    _operator?: string;
    _period?: string;
    _program?: string;
    _code?: string;
    _remaining?: number;
}

export default function BudgetPage({action, _source, _program, _period, _operator, _code, _remaining}: BudgetPageProps) {
    const [date, setDate] = useState<string>((new Date()).toISOString());
    const [value, setValue] = useState<string>('');
    const [source, setSource] = useState<string>(_source || '');
    const [period, setPeriod] = useState<string>(_period || '');
    const [program, setProgram] = useState<string>(_program || '');
    const [operator, setOperator] = useState<string>(_operator || '');
    const [desc, setDesc] = useState<string>('');
    const [code, setCode] = useState<string>(_code || '');
    const [descItems, setDescItems] = useState<IBudgetDescItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [btnState, setBtnState] = useState<IButtonState>({color: undefined, icon: undefined})

    // const [sourceList] = useLoadCategory('source');
    // const [periodList] = useLoadCategory('period');
    // const [programList] = useLoadCategory('program');
    // const [operatorList] = useLoadCategory('operator');
    const categoryList = useLiveQuery(() => db.category.toArray());
    const sourceList = useMemo(() => categoryList?.filter(cat => cat.context === 'source'), [categoryList]);
    const programList = useMemo(() => categoryList?.filter(cat => cat.context === 'program'), [categoryList]);
    const periodList = useMemo(() => categoryList?.filter(cat => cat.context === 'period'), [categoryList]);
    const operatorList = useMemo(() => categoryList?.filter(cat => cat.context === 'operator'), [categoryList]);

    const convertCategoryToComboList = (categoryList: ICategory[]): string[] => {
        if (categoryList && categoryList.length) {
            const list: string[] = categoryList?.map(item => item.title);
            return list;
        }
        return [];
    }

    const autocompleteToId = (value: string, list: ICategory[] | undefined) => {
        if (list) {
            const selected = list.find(item => item.title === value);
            return selected?._id;
        }
    }

    const handleTextChange = (fn: React.Dispatch<React.SetStateAction<string>>) => {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            fn(e.currentTarget.value);
        }
    }

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const data: IBudget = {
            date: new Date(date).toISOString(),
            source: autocompleteToId(source, sourceList) || '', 
            program: autocompleteToId(program, programList) || '', 
            period: autocompleteToId(period, periodList) || '', 
            operator: autocompleteToId(operator, operatorList) || '',
            action: action ? 'deposit' : 'withdrawal',
            code,
            desc: {desc, items: [...descItems]},
            value: parseInt(value),
        };
        createBudget(data)
        // axios.post('/api/budget', data)
            .then((res) => {
                setBtnState({color: 'green', icon: <IconCheck size={16} />});
                // console.log(res.data);
            })
            .catch((err) => {
                setBtnState({color: 'red', icon: <IconExclamationCircle size={16} />});
                console.log(err);
            })
            .finally(() => {
                setLoading(false);
                setTimeout(() => {
                    setBtnState({color: undefined, icon: undefined});
                }, 1000);
            });
    };

    const descChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDesc(e.currentTarget.value);
    }

    const addItemHandler = (item: IBudgetDescItem) => {
        setDescItems(s => [...s, {...item}])
    }

    const deleteItemHandler = (index: number) => {
        setDescItems(s => {
            if (index > -1 && index < s.length) {
                const updated = [...s];
                updated.splice(index, 1);
                return updated;
            }
            return s;
        });
    }
    return (
        <Container fluid>
            <form onSubmit={handleFormSubmit}>
                <Grid>
                    <Grid.Col span={12}>
                        <Input.Wrapper label="تاریخ">
                            <Box>
                                <DatePicker 
                                    containerStyle={{width: '100%'}}
                                    render={(value, openCalendar) => 
                                        <Group>
                                            <Button p={4} maw={32} mah={32} onClick={openCalendar}><IconCalendar size={24} /></Button>
                                            <Input style={{flexGrow: 2}} value={value} readOnly/>
                                        </Group>
                                    } 
                                    calendar={persian}
                                    locale={persian_fa} 
                                    value={date}
                                    onChange={setDate}
                                    calendarPosition="center" />
                            </Box>
                        </Input.Wrapper>
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Select searchable clearable
                            label="منبع"
                            tabIndex={0}
                            data={convertCategoryToComboList(sourceList as ICategory[])} 
                            value={source}
                            onChange={setSource}
                            placeholder="جاری، اختصاصی و..."/> 
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Select searchable clearable
                            label="دوره"
                            tabIndex={0}
                            data={convertCategoryToComboList(periodList as ICategory[])} 
                            value={period}
                            onChange={setPeriod}
                            placeholder="جاری، سنواتی و..."/> 
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Select searchable clearable
                            label="برنامه"
                            tabIndex={0}
                            data={convertCategoryToComboList(programList as ICategory[])} 
                            value={program}
                            onChange={setProgram}
                            placeholder="درمانی، دارویی و..."/> 
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <Select searchable clearable
                            label="واحد اجرایی"
                            tabIndex={0}
                            data={convertCategoryToComboList(operatorList as ICategory[])} 
                            value={operator}
                            onChange={setOperator}
                            placeholder="ستاد، بیمارستان شهیدزاده و..."/> 
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <TextInput
                            label="شناسه اعتبار"
                            tabIndex={0}
                            placeholder="نمونه: 3206"
                            value={code}
                            onChange={handleTextChange(setCode)} />
                    </Grid.Col>
                    <Grid.Col span={6}>
                        <NumberInput
                            label="مبلغ"
                            tabIndex={0}
                            max={_remaining}
                            rightSectionPointerEvents="none"
                            rightSection={<Text>ریال</Text>}
                            rightSectionWidth={40}
                            placeholder="10,000,000"
                            thousandSeparator=','
                            onChange={setValue} />
                    </Grid.Col>
                    <Grid.Col span={12}>
                        <DescriptionBox
                            addItem={addItemHandler}
                            deleteItem={deleteItemHandler}
                            descValue={desc}
                            items={descItems}
                            setDescValue={descChangeHandler}
                            label="شرح تخصیص"
                        />
                    </Grid.Col>
                </Grid>

                <Button 
                    loading={loading} 
                    type="submit" 
                    variant="filled" 
                    color={btnState.color} 
                    rightSection={btnState.icon}
                    mt={'md'} fullWidth>
                    ثبت
                </Button>
            </form>
        </Container>
    );
}
