import { Box, Button, Text, Combobox, Container, Grid, Group, Input, InputBase, Table, TextInput, useCombobox } from "@mantine/core";
import React, { useState } from "react";

const data = [
    {id: 1, desc: "متن آزمایشی", value: "10,000,000", budgetType: "دوره جاری - T01", type: "withdrawal", date: "1404/01/01"},
    {id: 2, desc: "متن آزمایشی", value: "25,560,000", budgetType: "دوره جاری - T01", type: "deposit", date: "1404/04/02"},
    {id: 3, desc: "متن آزمایشی", value: "70,050,000", budgetType: "دوره جاری - T01", type: "deposit", date: "1404/02/22"},
    {id: 4, desc: "متن آزمایشی", value: "110,000,000", budgetType: "دوره جاری - T01", type: "withdrawal", date: "1404/11/10"},
];

export default function BudgetActionsPage() {
    const filters = [
        "بر اساس شرح",
        "بر اساس منبع اعتبار",
        "براساس مقدار وارده",
        "بر اساس مقدار برداشت",
        "براساس مقدار باقی مانده",
    ];

    const rows = data.map(d => 
        <Table.Tr key={d.id}>
            <Table.Td>{d.id}</Table.Td>
            <Table.Td>
                <Text c={d.type == "withdrawal" ? "red" : "green"}>
                    {d.type == "withdrawal" ? "برداشت" : "واریز"}
                </Text>
            </Table.Td>
            <Table.Td>{d.value}</Table.Td>
            <Table.Td>{d.budgetType}</Table.Td>
            <Table.Td>{d.desc}</Table.Td>
            <Table.Td>{d.date}</Table.Td>
        </Table.Tr>
    );

    const combobox = useCombobox({
        onDropdownClose: () => combobox.resetSelectedOption(),
    });
    
    const [value, setValue] = useState<string | null>(null);
    
    const options = filters.map((item) => (
        <Combobox.Option value={item} key={item}>
            {item}
        </Combobox.Option>
    ));
    return (
        <Container fluid>
            <Group align="center">
                <TextInput
                    label="از تاریخ"
                    placeholder="1404/04/04" />
                <TextInput
                    label="تا تاریخ"
                    placeholder="1404/04/04" />
                    <Button mt={'lg'}>افزودن بازه زمانی</Button>
            </Group>
            <Grid>
                <Grid.Col span={{base: 12, lg: 6}} py={'md'}>
                    <TextInput 
                        type="search" 
                        placeholder="متن جستجو" />
                </Grid.Col>
                <Grid.Col span={{base: 12, lg: 3}} py={'md'}>
                    <Combobox
                        store={combobox}
                        withinPortal={false}
                        onOptionSubmit={(val) => {
                            setValue(val);
                            combobox.closeDropdown();
                        }}
                    >
                        <Combobox.Target>
                            <InputBase
                                component="button"
                                type="button"
                                pointer
                                rightSection={<Combobox.Chevron />}
                                onClick={() => combobox.toggleDropdown()}
                                rightSectionPointerEvents="none"
                            >
                                {value || <Input.Placeholder>انتخاب فیلتر</Input.Placeholder>}
                            </InputBase>
                        </Combobox.Target>
                        
                        <Combobox.Dropdown>
                            <Combobox.Options>{options}</Combobox.Options>
                        </Combobox.Dropdown>
                    </Combobox>
                </Grid.Col>
                <Grid.Col span={{base: 12, lg: 3}} py={'md'}>
                    <Button>افزودن فیلتر</Button>
                </Grid.Col>
            </Grid>

            <Box>
                <Table>
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Td>ردیف</Table.Td>
                            <Table.Td>عملیات</Table.Td>
                            <Table.Td>مقدار</Table.Td>
                            <Table.Td>نوع منبع</Table.Td>
                            <Table.Td>شرح</Table.Td>
                            <Table.Td>تاریخ</Table.Td>
                        </Table.Tr>
                    </Table.Thead>

                    <Table.Tbody>
                        {rows}
                    </Table.Tbody>
                </Table>
            </Box>
        </Container>
    );
}
