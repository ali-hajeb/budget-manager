import { Box, Container } from '@mantine/core';
import { JSX } from 'react';
import InputPlus from '../InputPlus';
import CategoryList from '../CategoryList';
import { ICategory } from '@/app/lib/models/category';

export interface ICategoryEditorProps {
    categories?: ICategory[];
    updateListHandler?: (value: string, source: string) => void;
    source: string;
    editHandler?: (id: string, value: string, source: string) => void;
    deleteHandler?: (id: string, source: string) => void;
}

export default function CategoryEditor({categories, source, updateListHandler, editHandler, deleteHandler}: ICategoryEditorProps): JSX.Element {
    return <Box>
        <InputPlus source={source} updateListHandler={updateListHandler}/>
        <CategoryList items={categories} source={source} deleteHandler={deleteHandler} editHandler={editHandler}/>
    </Box>
}
