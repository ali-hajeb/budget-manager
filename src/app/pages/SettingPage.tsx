import { Box, Button, Container, Grid, Group, Modal, TextInput, Title } from "@mantine/core";
import CategoryEditor from "../components/CategoryEditor";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
// import axios from "axios";
// import useLoadCategory from "../hooks/useLoadCategory";
// import { ICategory } from "../lib/models/category";
import { updateCategory, createCategory, deleteCategory } from "../lib/database/category/";
import { useLiveQuery } from "dexie-react-hooks";
import { db, loadDefaultData } from "../utils/db";
import { IconTableExport, IconUpload } from "@tabler/icons-react";

type Source = 'source' | 'period' | 'program' | 'operator';
// type SourceEditorHandler = ((data: ICategory) => Promise<void>);
// type ISourceEditor = Record<Source, any>;

export default function SettingPage() {
    const categoryList = useLiveQuery(() => db.category.toArray());
    // const [source, setSource, updateSource, createSource, deleteSource] = useLoadCategory('source');
    // const [period, setPeriod, updatePeriod, createPeriod, deletePeriod] = useLoadCategory('period');
    // const [program, setProgram, updateProgram, createProgram, deleteProgram] = useLoadCategory('program');
    // const [operator, setOperator, updateOperator, createOperator, deleteOperator] = useLoadCategory('operator');
    const [categoryEditorValue, setCategoryEditorValue] = useState<string>('');
    const [categoryEditorId, setCategoryEditorId] = useState<string>('');
    const [editorSource, setEditorSource] = useState<Source>('source');
    const [opened, { open, close }] = useDisclosure(false);

    // const sourceEditor = { 
    //     source: updateSource,
    //     period: updatePeriod,
    //     program: updateProgram,
    //     operator: updateOperator,
    // }

    // const sourceUpdator = {
    //     source: [createSource, deleteSource],
    //     period: [createPeriod, deletePeriod],
    //     program: [createProgram, deleteProgram],
    //     operator: [createOperator, deleteOperator],
    // }

    // const compileData = () => ({source: source, program: program, period: period, operator: operator});

    const editorTextChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCategoryEditorValue(e.currentTarget.value);
    }

    const editHandler = (id: string, value: string, source: string) => {
        setEditorSource(source as Source);
        setCategoryEditorId(id);
        setCategoryEditorValue(value);
        open();
    }

    const editCategories = (id: string, value: string, source: Source) => {
        // sourceEditor[source]({_id: id, title: value, context: source});
        updateCategory({_id: id, title: value, context: source});
    };

    const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        editCategories(categoryEditorId, categoryEditorValue, editorSource);
        close();
    }
    
    const updateCategories = (value: string, source: string) => {
        createCategory({title: value, context: source});

        // sourceUpdator[source as Source][0]({title: value, context: source});
        // createSource({title: value, context: source});
        // axios.post("/api/category", { title: value, context: source})
        //     .then((res) => {
        //             console.log(res.data);
        //         })
        //     .catch((err) => {
        //             console.log(err);
        //         });

        // console.log(value, source);
        // sourceEditor[source as Source](s => {
        //     const updated = [...s];
        //     updated.push({id: `${updated.length}`, text: value});
        //
        //     const data = compileData();
        //     saveData({...data, [source]: updated});
        //
        //     return updated;
        // });
    };

    const deleteCategoryHandler = (id: string, source: string) => {
        deleteCategory(id);
        // sourceUpdator[source as Source][1](id);
        // deleteSource(id);
    };

    return (
        <Container fluid>
            <Grid>
                <Grid.Col span={6} p={'md'}>
                    <Title order={2} fz={'h5'} mt={'md'} mb={'sm'}>منابع</Title>
                    <CategoryEditor 
                        source="source" 
                        deleteHandler={deleteCategoryHandler} 
                        editHandler={editHandler} 
                        updateListHandler={updateCategories} 
                        // categories={source}
                        categories={categoryList?.filter(cat => cat.context === 'source')} />
                </Grid.Col>
                <Grid.Col span={6} p={'md'}>
                    <Title order={2} fz={'h5'} mt={'md'} mb={'sm'}>برنامه</Title>
                    <CategoryEditor 
                        source="program" 
                        deleteHandler={deleteCategoryHandler} 
                        editHandler={editHandler} 
                        updateListHandler={updateCategories}
                        // categories={program}
                        categories={categoryList?.filter(cat => cat.context === 'program')} />
                </Grid.Col>
                <Grid.Col span={6} p={'md'}>
                    <Title order={2} fz={'h5'} mt={'md'} mb={'sm'}>واحد اجرایی</Title>
                    <CategoryEditor 
                        source="operator"
                        deleteHandler={deleteCategoryHandler} 
                        editHandler={editHandler}
                        updateListHandler={updateCategories}
                        // categories={operator}
                        categories={categoryList?.filter(cat => cat.context === 'operator')} />
                </Grid.Col>
                <Grid.Col span={6} p={'md'}>
                    <Title order={2} fz={'h5'} mt={'md'} mb={'sm'}>دوره</Title>
                    <CategoryEditor 
                        source="period" 
                        deleteHandler={deleteCategoryHandler} 
                        editHandler={editHandler} 
                        updateListHandler={updateCategories}
                        // categories={period}
                        categories={categoryList?.filter(cat => cat.context === 'period')} />
                </Grid.Col>
                <Grid.Col span={12}>
                    <Group justify="flex-end">
                        <Button onClick={loadDefaultData} leftSection={<IconUpload size={20} />}>
                            بارگیری اطلاعات پیش فرض
                        </Button>
                        {/* <Button onClick={exportDatabase} leftSection={<IconTableExport size={20} />}> */}
                        {/*     پشتیبان‌‌گیری پایگاه داده */}
                        {/* </Button> */}
                    </Group>
                </Grid.Col>
            </Grid>
            <Modal opened={opened} onClose={close} title="ویرایش">
                <form onSubmit={submitHandler}>
                    <TextInput
                        label='عنوان'
                        value={categoryEditorValue}
                        onChange={editorTextChangeHandler}
                        placeholder={'متن مورد نظر خود را وارد کنید...'} />
                    <Button type="submit" variant="filled" mt={'md'} fullWidth>ثبت</Button>
                </form>
            </Modal>
        </Container>
    );
}
