'use client'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ICategory } from '../lib/models/category';

export default function useLoadCategory(category: string) {
    const [data, setData] = useState<ICategory[]>([]);

    useEffect(() => {
        // const res = JSON.parse(localStorage.getItem('data') || '{}');
        axios.get("/api/category", {params: { context: category}})
            .then((res) => {
                if (res.data.category)
                    setData(res.data.category);
                // console.log("category", res.data, data);
            })
            .catch(err => console.log(err))
    }, []);

    const updateCategory = async (data: ICategory) => {
        try {
            const res = await axios.patch("/api/category", data)
            if (res.data.category) {
                setData(s => {
                    const updated = [...s];
                    const index = updated.findIndex(item => item._id === data._id);
                    if (index > -1) {
                        updated[index] = data;
                    }

                    return updated;
                });
            }
        } catch (error) {
            console.log(error);
        }
    }

    const createCategory = async (data: ICategory) => {
        try {
            const res = await axios.post("/api/category", data)
            setData(s => {
                if (res.data.category) {
                    const updated = [...s, res.data.category];
                    return updated;
                }
                return s;
            });
        } catch (error) {
            console.log(error);
        }
    }

    const deleteCategory = async (id: string) => {
        try {
            const res = await axios.delete("/api/category", {data: {_id: id}})
            if (res.data.category) {
                setData(s => {
                    const updated = [...s];
                    const index = updated.findIndex(item => item._id === id);
                    if (index > -1) {
                        updated.splice(index, 1);
                    }
                    return updated;
                })
            }
        } catch (error) {
            console.log(error);
        }
    }
    return [data, setData, updateCategory, createCategory, deleteCategory];
}
