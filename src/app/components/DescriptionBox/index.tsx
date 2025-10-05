'use client'
import { IBudgetDescItem } from "@/app/types/data";
import { Box, Button, Flex, Grid, Group, InputWrapper, Stack, Text, TextInput } from "@mantine/core";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { useState } from "react";

export interface IDescriptionBoxProps {
    label?: string;
    descValue: string;
    setDescValue: React.ChangeEventHandler<HTMLInputElement>;
    items: IBudgetDescItem[];
    addItem: (item: IBudgetDescItem) => void;
    deleteItem: (index: number) => void;
}

export default function DescriptionBox({label, descValue, setDescValue, items, deleteItem, addItem}: IDescriptionBoxProps) {
    const listItems = items.map((item, index) => 
        <DescriptionBoxItem 
            key={index}
            title={item.title} 
            value={item.value} 
            index={index} 
            deleteHandler={deleteItem} />);

    const [title, setTitle] = useState<string>('');
    const [desc, setDesc] = useState<string>('');

    const submitItem = () => {
        addItem({title: title, value: desc});
        setTitle('');
        setDesc('');
    }

    const titleChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.currentTarget.value);
    }

    const descChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDesc(e.currentTarget.value);
    }

    const buttonClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        submitItem();
    }

    return (
        <Box>
            <InputWrapper 
                label={label}>
                <TextInput
                    value={descValue}
                    placeholder="خلاصه توضیحات"
                    onChange={setDescValue} />
                <Stack bg={'dark.0'} gap={0}>
                    {listItems}
                </Stack>
                <Flex align={"center"} justify={'space-between'} gap={'sm'} mt={'md'}>
                    <Box style={{flexGrow: 2}}>
                        <TextInput
                            value={title}
                            onChange={titleChangeHandler}
                            placeholder="عنوان جزئیات" />
                    </Box>
                    <Box style={{flexGrow: 3}}>
                        <TextInput
                            value={desc}
                            onChange={descChangeHandler}
                            placeholder="شرح جزئیات" />
                    </Box>
                    <Box >
                        <Button
                            variant="filled"
                            w={32}
                            h={32}
                            p={1}
                            onClick={buttonClickHandler}>
                            <IconPlus size={24} color={'white'} />
                        </Button>
                    </Box>
                </Flex>
            </InputWrapper>
        </Box>
    );
}

interface IDescriptionBoxItemProps {
    index: number;
    title: string;
    value: string | number;
    deleteHandler: (index: number) => void;
}

function DescriptionBoxItem({index, title, value, deleteHandler}: IDescriptionBoxItemProps) {
    const buttonClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        deleteHandler(index);
    }

    return <Flex align={"center"} justify={'space-between'} p={'xs'} gap={'sm'}>
        <Box style={{width: '30%'}} bg={'white'} bdrs={'md'}>
            <Text p={'xs'} fz={'sm'}>{title}</Text>
        </Box>
        <Box style={{width: '60%'}} bg={'white'} bdrs={'md'}>
            <Text p={'xs'} fz={'sm'}>{value}</Text>
        </Box>
        <Box>
            <Button variant="transparent" onClick={buttonClickHandler}>
                <IconTrash size={16} color={'grey'} />
            </Button>
        </Box>
    </Flex>
}
