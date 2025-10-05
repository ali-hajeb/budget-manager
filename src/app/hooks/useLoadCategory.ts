'use client'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ICategory } from '../lib/models/category';
import { db } from '../utils/db';
import { useLiveQuery } from 'dexie-react-hooks';

type IReturnType = [ICategory[] | undefined, (data: ICategory) => Promise<void>,  (data: ICategory) => Promise<void>, (id: string) => Promise<void>]

export default function useLoadCategory(category: string): IReturnType {
    // const [data, setData] = useState<ICategory[]>([]);

    const categoryList = useLiveQuery(() => db.category.toArray());

    useEffect(() => {
        // const res = JSON.parse(localStorage.getItem('data') || '{}');

        // axios.get("/api/category", {params: { context: category}})
        //     .then((res) => {
        //         if (res.data.category)
        //             setData(res.data.category);
        //         // console.log("category", res.data, data);
        //     })
        //     .catch(err => console.log(err))

    }, []);

    const updateCategory = async (data: ICategory) => {
        try {

            const {_id, ...updatedCategory} = data;
            if (data._id) {
                await db.category.update(_id, {...updatedCategory});
            }

            // const res = await axios.patch("/api/category", data)
            // if (res.data.category) {
            //     setData(s => {
            //         const updated = [...s];
            //         const index = updated.findIndex(item => item._id === data._id);
            //         if (index > -1) {
            //             updated[index] = data;
            //         }
            //
            //         return updated;
            //     });
            // }
        } catch (error) {
            console.log(error);
        }
    }

    const createCategory = async (data: ICategory) => {
        try {
            await db.category.add({
                ...data
            });
            // const res = await axios.post("/api/category", data)
            // setData(s => {
            //     if (res.data.category) {
            //         const updated = [...s, res.data.category];
            //         return updated;
            //     }
            //     return s;
            // });
        } catch (error) {
            console.log(error);
        }
    }

    const deleteCategory = async (id: string) => {
        try {
            await db.category.delete(id);

            // const res = await axios.delete("/api/category", {data: {_id: id}})
            // if (res.data.category) {
            //     setData(s => {
            //         const updated = [...s];
            //         const index = updated.findIndex(item => item._id === id);
            //         if (index > -1) {
            //             updated.splice(index, 1);
            //         }
            //         return updated;
            //     })
            // }
        } catch (error) {
            console.log(error);
        }
    }
    // return [data, setData, updateCategory, createCategory, deleteCategory];
    return [categoryList, updateCategory, createCategory, deleteCategory];
}
