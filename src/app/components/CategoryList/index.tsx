import { ICategory } from '@/app/lib/models/category';
import { Box, Button, Grid, Group, Stack, Text } from '@mantine/core';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { JSX } from 'react'

export interface ICategoryListProps {
    items?: ICategory[];
    source: string;
    editHandler?: (id: string, value: string, source: string) => void;
    deleteHandler?: (id: string, source: string) => void;
}

export default function CategoryList({items, source, editHandler, deleteHandler}: ICategoryListProps): JSX.Element {
    const listItems = items?.map(item => 
        <CategoryItem 
            _id={item._id} 
            key={item.title} 
            context={source}
            title={item.title} 
            editHandler={editHandler} 
            deleteHandler={deleteHandler} />);
    return (<Stack pt={'md'}>
        {listItems}
    </Stack>);
}

export interface ICategoryItemProps extends ICategory {
    editHandler?: (id: string, value: string, source: string) => void;
    deleteHandler?: (id: string, source: string) => void;
}

export function CategoryItem({_id: id, title, context, editHandler, deleteHandler}: ICategoryItemProps): JSX.Element {
    const editClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (editHandler && id) editHandler(id, title, context);
    }

    const deleteClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (deleteHandler && id) deleteHandler(id, context);
    }

    return <Box style={{borderBottom: '1px solid #ccc'}}>
        <Grid grow>
            <Grid.Col span={8}>
                <Text>{title}</Text>
            </Grid.Col>
            <Grid.Col span={4}>
                <Group justify='end'>
                    {editHandler && <Button p={0} variant='transparent' onClick={editClickHandler}>
                        <IconPencil size={16} color='grey' />
                    </Button>}
                    {deleteHandler && <Button p={0} variant='transparent' onClick={deleteClickHandler}>
                        <IconTrash size={16} color='grey' />
                    </Button>}
                </Group>
            </Grid.Col>
        </Grid>
    </Box>
}
