'use client'
import { Accordion, Box, Button, Container, Flex, Grid, Group, Modal, NumberFormatter, NumberInput, Table, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import type { CategoryType, IBudgetPopulated } from "../types/data";
import { IconChevronLeft, IconChevronRight, IconDatabaseShare, IconEye, IconPrinter, IconRefresh, IconTrash } from "@tabler/icons-react";
import { shamsi } from "../utils/date";
import { pdf } from '@react-pdf/renderer';
import SearchBox from "../components/SearchBox";
import { saveAs } from 'file-saver';
import { filterFields } from "../constants";
import { ListReportPage, ReportPage } from "./ReportPage";
import BudgetPage from "./BudgetIncreasePage";
import { toFarsiNumber } from "../utils/number";
import { db } from "../utils/db";
import { useLiveQuery } from "dexie-react-hooks";
import { IBudget } from "../lib/models/budget";
import { Collection, InsertType } from "dexie";
import { deleteBudget } from "../lib/database/budget";

export const Categories: Record<CategoryType, string> = {source: 'منبع', period: 'دوره', program: 'برنامه', operator: 'واحد اجرایی'};

interface ISearchFilter {
    type: 1 | 2 | 3 | 0;
    field: string;
    value: string | number;
}

const LIMIT = 25;

export default function BudgetListPage() {
    // const [data, setData] = useState<IBudgetPopulated[]>([]);
    const [viewMode, setViewMode] = useState<IBudgetPopulated | null>(null);
    const [allocationMode, setAllocationMode] = useState<IBudgetPopulated | null>(null);
    const [printMode, setPrintMode] = useState<IBudgetPopulated[] | null>(null);
    const [page, setPage] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [printItemCount, setPrintItemCount] = useState<number>(0);
    const [opened, { open, close }] = useDisclosure(false);
    const [searchFilter, setSearchFilter] = useState<ISearchFilter>({type: 0, field: '', value: ''});

    const data = useLiveQuery(async () => {
        const rawBudgets = await db.budget.toArray();
        const list = await Promise.all(
            rawBudgets.map(async (budget) => {
                // Populate each FK individually (or use .with() on collection if possible)
                const withSource = budget.source 
                    ? { ...budget, source: await db.category.get(budget.source) } 
                    : { ...budget, source: null };

                const withProgram = withSource.program 
                    ? { ...withSource, program: await db.category.get(withSource.program) } 
                    : { ...withSource, program: null };

                const withPeriod = withProgram.period 
                    ? { ...withProgram, period: await db.category.get(withProgram.period) } 
                    : { ...withProgram, period: null };

                const withOperator = withPeriod.operator 
                    ? { ...withPeriod, operator: await db.category.get(withPeriod.operator) } 
                    : { ...withPeriod, operator: null };

                return withOperator;
            })
        );
        console.log(list);

        if (searchFilter && list) {

        console.log('1');
            switch (searchFilter.type) { 
                case 1: {
                    console.log('2');
                    return list.filter(budget => 
                        ((budget as unknown as IBudgetPopulated)[searchFilter.field as CategoryType].title)
                            .includes(searchFilter.value.toString()));
                }
                case 2: {
                    console.log('3');
                    return list.filter(budget => 
                        parseInt(budget[searchFilter.field as ('value' | 'remaining')] as unknown as string) === parseInt(searchFilter.value as string));
                }
                case 3: {
                    console.log('4');
                    return list.filter(budget => 
                        (budget[searchFilter.field as keyof IBudget] as string)
                            .includes(searchFilter.value as string));
                }
                default: 
                    console.log('5');
                    return list;
            } 
        } else {
                    console.log('6');
            return list;
        }
    }, [searchFilter]);

    const getList = useCallback(() => {
        // axios.get('/api/budget', { params: { filter: {}, skip: page * LIMIT, limit: LIMIT }})
        //     .then(res => {
        //         setData(res.data.budget);
        //         if (res.data.budget && res.data.budget.length) {
        //             const items = res.data.budget.filter((item: IBudgetPopulated) => item.action === 'init').length;
        //             const total = Math.ceil(items / LIMIT);
        //             setTotalPages(total);
        //         }
        //     })
        //     .catch(err => {
        //         console.error(err);
        //     });
    }, []);

    useEffect(() => {
        getList();
    }, []);

    const searchHandler = (search: Record<string, string | number | object>) => {
        // axios.get('/api/budget', { params: { filter: JSON.stringify({...search}), skip: 0, limit: LIMIT}})
        //     .then(res => {
        //         setData(res.data.budget);
        //     })
        //     .catch(err => {
        //         console.error(err);
        //     });
        
        for (const key in search) {
            console.log(">", key, Categories['operator']);
            if (key === 'noFilter') {
                setSearchFilter({type: 0, field: '', value: ''})
                break;
            } else if (Categories[key as CategoryType]) {
                console.log("+", key, search[key]);
                setSearchFilter({type: 1, field: key, value: search[key] as string})
            } else if (key === 'value' || key === 'remaining') {
                console.log("$", key, search[key]);
                setSearchFilter({type: 2, field: key, value: search[key] as number})
            } else {
                console.log("*", key, search[key]);
                setSearchFilter({type: 3, field: key, value: search[key] as string})
            }
        }

    }

    const viewRecordHandler = (record: IBudgetPopulated) => {
        setViewMode(record);
        open();
    };

    const allocationHandler = (record: IBudgetPopulated) => {
        setAllocationMode(record);
        open();
    };

    const deleteRecordHandler = (id: string, deleteSub?: boolean) => {
        deleteBudget(id, deleteSub);

        // axios.delete("/api/budget", { data: {_id: id, deleteSub: deleteSub? deleteSub : false}})
        //     .then(_ => {
        //         setData(s => {
        //             const updated = [...s];
        //             const index = updated.findIndex(item => item._id === id);
        //             if (index > -1) {
        //                 updated.splice(index, 1);
        //             }
        //
        //             return updated;
        //         });
        //     })
        //     .catch(err => {
        //         console.log(err);
        //     });
    };

    const modalCloseHandler = () => {
        setViewMode(null);
        setPrintMode(null);
        setAllocationMode(null);
        close()
    }

    const printListClickHandler = () => {
        if (data) {
            setPrintMode(s => {
                const list = data.filter(item => item.action === 'init')
                setPrintItemCount(list.length);
                return list;
            });
            open();
        }
    }

    const printItemCountChangeHandler = (number: string | number) => {
        setPrintItemCount(parseInt(number.toString()));
    }

    const generateReport = () => {
        console.log(printMode, viewMode);
        if (viewMode && data) {
            console.log('VIEW');
            let list: IBudgetPopulated[] = [];
            if (viewMode?.action === 'init') {
                list = data.filter(item => item.code === viewMode.code);
                // console.log(list);
            }
            pdf(<ReportPage title="گزارش اعتبار" budget={viewMode} list={list}/>).toBlob()
                // pdf(<Page1 num={viewMode.value}/>).toBlob()
                .then(blob => {
                    console.log("view", blob);
                    saveAs(blob, 'budget_report.pdf');
                    window.location.reload();
                })
                .catch(err => {console.error(err)})
        }
    }

    const generateListReport = () => {
        if (printMode && printMode.length > 0) {
            console.log('PRINT');
            const items = printMode.slice(0, printItemCount);
            pdf(<ListReportPage title="فهرست منابع اعتبار" items={items}/>).toBlob()
                // pdf(<Page2 title="متن آزمایشی"/>).toBlob()
                .then(blob => {
                    console.log("print", blob);
                    saveAs(blob, 'report.pdf');
                    window.location.reload();
                })
                .catch(err => {console.error(err)})
        }
    }
    return (
        <Container fluid>
            <Modal opened={opened} onClose={modalCloseHandler} title="" size={'auto'}>
                {allocationMode?._id && 
                    <BudgetPage 
                        _code={allocationMode.code}
                        _source={allocationMode.source.title}
                        _period={allocationMode.period.title}
                        _program={allocationMode.program.title}
                        _operator={allocationMode.operator.title}
                        _remaining={allocationMode.remaining}
                        action={false} />}
                {printMode && <NumberInput 
                    label='تعداد ردیف' 
                    placeholder={`حداکثر ${printMode.length} ردیف`} 
                    max={printMode.length} 
                    defaultValue={printMode.length}
                    onChange={printItemCountChangeHandler} />}
                {viewMode?._id &&
                    <Grid>
                        <Grid.Col span={{base: 12, md: viewMode.action === 'init' ? 3 : 12}}>
                            <Table withTableBorder miw={viewMode.action !== 'init' ? 350 : 'auto'}>
                                <Table.Tbody>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'} colSpan={2} ta={'center'}>سند منبع اعتبار</Table.Th>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>تاریخ</Table.Th>
                                        <Table.Td>{shamsi(viewMode.date)}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>نوع منبع</Table.Th>
                                        <Table.Td>{viewMode.source.title}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>دوره</Table.Th>
                                        <Table.Td>{viewMode.period.title}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>برنامه</Table.Th>
                                        <Table.Td>{viewMode.program.title}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>شناسه اعتباری</Table.Th>
                                        <Table.Td>{viewMode.code}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>واحد اجرایی</Table.Th>
                                        <Table.Td>{viewMode.operator.title}</Table.Td>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'}>مبلغ</Table.Th>
                                        <Table.Td><NumberFormatter value={viewMode.value} thousandSeparator/> ریال</Table.Td>
                                    </Table.Tr>
                                    {viewMode.desc.desc && <>
                                    <Table.Tr>
                                        <Table.Th bg={'gray.2'} colSpan={2} ta={'center'}>شرح</Table.Th>
                                    </Table.Tr>
                                    <Table.Tr>
                                        <Table.Td>{viewMode.desc.desc}</Table.Td>
                                    </Table.Tr>
                                    </>
                                    }
                                    {viewMode.desc.items.map((item, index) =>
                                        <Table.Tr key={index}>
                                            <Table.Th bg={'gray.2'}>{item.title}</Table.Th>
                                            <Table.Td>{item.value}</Table.Td>
                                        </Table.Tr>)
                                    }
                                </Table.Tbody>
                            </Table>
                        </Grid.Col>
                        {viewMode.action === 'init' &&
                        <Grid.Col span={{base: 12, md: 9}}>
                            <Table withTableBorder striped highlightOnHover>
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>ردیف</Table.Th>
                                        <Table.Th>نوع</Table.Th>
                                        <Table.Th>منبع</Table.Th>
                                        <Table.Th>دوره</Table.Th>
                                        <Table.Th>برنامه</Table.Th>
                                        <Table.Th>واحد اجرایی</Table.Th>
                                        <Table.Th>مبلغ (ریال)</Table.Th>
                                        <Table.Th>شرح</Table.Th>
                                        <Table.Th>تاریخ</Table.Th>
                                        <Table.Th>عملیات</Table.Th>
                                    </Table.Tr>
                                </Table.Thead>
                                <Table.Tbody>
                                    {data && data.filter(d => d.code === viewMode.code).reverse()
                                        .map((row, index) => <Table.Tr key={row._id}>
                                            <Table.Td>{index + 1}</Table.Td>
                                            <Table.Td>{row.action === 'withdrawal' ? 
                                                <Text c="red" size="sm">تخصیص اعتبار</Text> 
                                                : 
                                                <Text size="sm" c="green">افزایش اعتبار</Text>}
                                            </Table.Td>
                                            <Table.Td>{row.source && row.source.title}</Table.Td>
                                            <Table.Td>{row.period && row.period.title}</Table.Td>
                                            <Table.Td>{row.program && row.program.title}</Table.Td>
                                            <Table.Td>{row.operator && row.operator.title}</Table.Td>
                                            <Table.Td><NumberFormatter value={row.value} thousandSeparator/></Table.Td>
                                            <Table.Td>{row.desc.desc}</Table.Td>
                                            <Table.Td>{shamsi(row.date)}</Table.Td>
                                            <Table.Td>
                                                <Group wrap="nowrap">
                                                    <Button p={0} variant="transparent" onClick={() => viewRecordHandler(row)} m={0}>
                                                        <IconEye size={16} color="grey"/>
                                                    </Button>
                                                    <Button 
                                                        p={0} 
                                                        variant="transparent" 
                                                        onClick={() => deleteRecordHandler(row._id || '0', false)} m={0}>
                                                        <IconTrash size={16} color="grey"/>
                                                    </Button>
                                                </Group>
                                            </Table.Td>
                                        </Table.Tr>)}
                                </Table.Tbody>
                            </Table>
                        </Grid.Col>
                        }
                    </Grid>
                }
                {viewMode?._id && <Button onClick={generateReport} mt={'md'}>چاپ</Button>}
                {printMode && <Button onClick={generateListReport} mt={'md'}>چاپ</Button>}
            </Modal>
            <Flex gap={'sm'} justify={'space-between'} align={'center'} mb={'md'}>
                <Button variant="filled" p={0} w={48} onClick={printListClickHandler}><IconPrinter size={24} /></Button>
                <Button variant="filled" p={0} w={48} onClick={getList}><IconRefresh size={24} /></Button>
                <Box style={{flexGrow: 2}}>
                    <SearchBox filterFields={filterFields} searchHandler={searchHandler}/>
                </Box>
            </Flex>
            <Accordion>
                <Table.ScrollContainer minWidth={200}>
                    <Table highlightOnHover>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th></Table.Th>
                                <Table.Th>ردیف</Table.Th>
                                <Table.Th>شناسه</Table.Th>
                                <Table.Th>منبع</Table.Th>
                                <Table.Th>دوره</Table.Th>
                                <Table.Th>برنامه</Table.Th>
                                <Table.Th>واحد اجرایی</Table.Th>
                                <Table.Th>مبلغ (ریال)</Table.Th>
                                <Table.Th>مانده (ریال)</Table.Th>
                                <Table.Th>تاریخ</Table.Th>
                                <Table.Th>عملیات</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            {data && data.filter(d => d.action === 'init')
                                .slice(page * LIMIT, page * LIMIT + LIMIT)
                                .map((item, i) => <React.Fragment key={i}><Table.Tr>
                                    <Table.Td>
                                        <Accordion.Item key={item._id} maw={16} value={`${i}`}> 
                                            <Accordion.Control maw={16}>
                                            </Accordion.Control>
                                        </Accordion.Item>
                                    </Table.Td>
                                    <Table.Td>{i + 1}</Table.Td>
                                    <Table.Td>{item.code}</Table.Td>
                                    <Table.Td>{item.source && item.source.title}</Table.Td>
                                    <Table.Td>{item.period && item.period.title}</Table.Td>
                                    <Table.Td>{item.program && item.program.title}</Table.Td>
                                    <Table.Td>{item.operator && item.operator.title}</Table.Td>
                                    <Table.Td><NumberFormatter value={item.value} thousandSeparator/></Table.Td>
                                    <Table.Td><NumberFormatter value={item.remaining} thousandSeparator/></Table.Td>
                                    <Table.Td>{shamsi(item.date)}</Table.Td>
                                    <Table.Td>
                                        <Group wrap="nowrap">
                                            <Button variant="transparent" onClick={() => viewRecordHandler(item)} p={0} m={0}>
                                                <IconEye size={16} color="grey"/>
                                            </Button>
                                            <Button variant="transparent" onClick={() => allocationHandler(item)} p={0} m={0}>
                                                <IconDatabaseShare size={16} color="grey"/>
                                            </Button>
                                            <Button variant="transparent" 
                                                onClick={() => deleteRecordHandler(item._id || '0', true)} p={0} m={0}>
                                                <IconTrash size={16} color="grey"/>
                                            </Button>
                                        </Group>
                                    </Table.Td>
                                </Table.Tr>
                                    <Table.Tr bg={'lavender'} p={0}>
                                        <Table.Td colSpan={12} p={0} bd={'none'}>
                                            <Accordion.Item key={item._id} bd={'none'} value={`${i}`}>
                                                <Accordion.Panel bd={'none'}>
                                                    <Table>
                                                        <Table.Thead>
                                                            <Table.Tr>
                                                                <Table.Th>ردیف</Table.Th>
                                                                <Table.Th>نوع</Table.Th>
                                                                <Table.Th>منبع</Table.Th>
                                                                <Table.Th>دوره</Table.Th>
                                                                <Table.Th>برنامه</Table.Th>
                                                                <Table.Th>واحد اجرایی</Table.Th>
                                                                <Table.Th>مبلغ (ریال)</Table.Th>
                                                                <Table.Th>شرح</Table.Th>
                                                                <Table.Th>تاریخ</Table.Th>
                                                                <Table.Th>عملیات</Table.Th>
                                                            </Table.Tr>
                                                        </Table.Thead>
                                                        <Table.Tbody>
                                                            {data.length && data.filter(d => d.code === item.code).reverse()
                                                                .map((row, index) => <Table.Tr key={row._id}>
                                                                    <Table.Td>{index + 1}</Table.Td>
                                                                    <Table.Td>{row.action === 'withdrawal' ? 
                                                                        <Text c="red" size="sm">تخصیص اعتبار</Text> 
                                                                        : 
                                                                        <Text size="sm" c="green">افزایش اعتبار</Text>}
                                                                    </Table.Td>
                                                                    <Table.Td>{row.source && row.source.title}</Table.Td>
                                                                    <Table.Td>{row.period && row.period.title}</Table.Td>
                                                                    <Table.Td>{row.program && row.program.title}</Table.Td>
                                                                    <Table.Td>{row.operator && row.operator.title}</Table.Td>
                                                                    <Table.Td><NumberFormatter value={row.value} thousandSeparator/></Table.Td>
                                                                    <Table.Td>{row.desc.desc}</Table.Td>
                                                                    <Table.Td>{shamsi(row.date)}</Table.Td>
                                                                    <Table.Td>
                                                                        <Group wrap="nowrap">
                                                                            <Button p={0} variant="transparent" onClick={() => viewRecordHandler(row)} m={0}>
                                                                                <IconEye size={16} color="grey"/>
                                                                            </Button>
                                                                            <Button 
                                                                                p={0} 
                                                                                variant="transparent" 
                                                                                onClick={() => deleteRecordHandler(row._id || '0', false)} m={0}>
                                                                                <IconTrash size={16} color="grey"/>
                                                                            </Button>
                                                                        </Group>
                                                                    </Table.Td>
                                                                </Table.Tr>)}
                                                        </Table.Tbody>
                                                    </Table>
                                                </Accordion.Panel>
                                            </Accordion.Item>
                                        </Table.Td>
                                    </Table.Tr>
                                </React.Fragment>)}
                        </Table.Tbody>
                    </Table>
                </Table.ScrollContainer>
            </Accordion>
            <Group align="center" justify="center">
                <Button onClick={() => {setPage(p => p - 1)}} disabled={page - 1 <= -1} p={0} variant="subtle"><IconChevronRight size={24} /></Button>
                <Text>{toFarsiNumber(`${page + 1}/${totalPages}`)}</Text>
                <Button onClick={() => {setPage(p => p + 1)}} disabled={page + 1 >= totalPages} p={0} variant="transparent"><IconChevronLeft size={24} /></Button>
            </Group>
        </Container>
    );
}
