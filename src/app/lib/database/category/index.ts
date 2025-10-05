import { db, ICategory } from '../../../utils/db';

const updateCategory = async (data: ICategory) => {
    try {
        const {_id, ...updatedCategory} = data;
        if (data._id) {
            await db.category.update(_id, {...updatedCategory});
        }
    } catch (error) {
        console.log(error);
    }
}

const createCategory = async (data: ICategory) => {
    try {
        await db.category.add({
            ...data
        });
    } catch (error) {
        console.log(error);
    }
}

const deleteCategory = async (id: string) => {
    try {
        await db.category.delete(id);
    } catch (error) {
        console.log(error);
    }
}

export {
    createCategory,
    updateCategory,
    deleteCategory,
};
