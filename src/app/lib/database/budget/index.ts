import { db, IBudget } from '../../../utils/db';

const createBudget = async (data: IBudget) => {
    try {
        const existingBudgets = await db.budget.where('action')
                                                .equalsIgnoreCase('init')
                                                .filter(item => item.code === data.code).toArray();
        if (existingBudgets && existingBudgets.length > 0) {
            const existingBudget = existingBudgets[0];
            const action = data.action === 'withdrawal' ? -1 : 1;
            const updatedRemaining = (existingBudget.remaining as number) + action * data.value;
            await db.budget.update(existingBudget._id, {remaining: updatedRemaining});
        } else {
            data.remaining = data.value;
            data.action = 'init';
        }
        await db.budget.add({...data});
    } catch (error) {
        console.error(error);
    }
};

const getBudget = async () => {
    try {
    } catch (error) {
        console.error(error);
    }
}

const updateBudget = async (data: IBudget) => {
    try {
        const {_id, ...updatedData} = data;
        await db.budget.update(_id, {...updateBudget});
    } catch (error) {
        console.error(error);
    }
};

const deleteBudget = async (id: string, deleteSub?: boolean) => {
    try {
        const item = await db.budget.where('_id').equals(id).first();
        if (item) {
            await db.budget.delete(item._id);
            if (item.action !== 'init') {
                const mainBudget = await db.budget.where('code').equals(item.code).first();
                const multiplier = item.action === 'withdrawal' ? 1 : -1;
                if (mainBudget) {
                    const updatedRemaining = (mainBudget.remaining || 0) + (multiplier * item.value);
                    await db.budget.update(mainBudget._id, {remaining: updatedRemaining});
                }

            }
            if (deleteSub) {
                await db.budget.where('code').equals(item.code).delete();
            }
        }
    } catch (error) {
        console.error(error);
    }
}

export {
    createBudget,
    deleteBudget,
}
