import { Types } from 'mongoose';
import Budget, { IBudget } from "@/app/lib/models/budget";
import { NextRequest, NextResponse } from "next/server";
import dbconnect from "@/app/config/database.js";
import Category, { ICategory } from '@/app/lib/models/category';
import { CategoryType } from '@/app/types/data';

const Categories = {source: 'منبع', period: 'دوره', program: 'برنامه', operator: 'واحد اجرایی'};

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    await dbconnect();

    try {
        const query = Object.fromEntries(searchParams.entries());
        const {skip = '0', limit = '20', sort = {createdAt: -1}, filter = '{}'} = query;
        console.log(query)
        // const budget = await Budget.find({...JSON.parse(filter)}, null, { skip, limit, sort})
        const budgets = await Budget.find()
            .populate(['source', 'program', 'period', 'operator']);
        // const budget = await Budget.aggregate([
        //     {
        //         $lookup: {
        //             from: 'Category',
        //             localField: 'source',
        //             foreignField: 'title',
        //             as: 'source'
        //         },
        //     },
        //     {
        //         $unwind: "$source"
        //     },
        //     {
        //         $lookup: {
        //             from: 'Category',
        //             localField: 'program',
        //             foreignField: 'title',
        //             as: 'program'
        //         },
        //     },
        //     {
        //         $unwind: "$program"
        //     },
        //     {
        //         $lookup: {
        //             from: 'Category',
        //             localField: 'period',
        //             foreignField: 'title',
        //             as: 'period'
        //         },
        //     },
        //     {
        //         $unwind: "$period"
        //     },
        //     {
        //         $lookup: {
        //             from: 'Category',
        //             localField: 'operator',
        //             foreignField: 'title',
        //             as: 'operator'
        //         },
        //     },
        //     {
        //         $unwind: "$operator"
        //     },
        // ])
        // console.log(budgets);
        const f = JSON.parse(filter);
        const budget = budgets.filter((item, i) => {
            console.log(f)
            for (const key in f) {
                // console.log(">", key, Categories['operator']);
                if (Categories[key as CategoryType]) {
                    // console.log("+", key, f[key], item[key]);
                    return ((item[key as keyof IBudget] as unknown as ICategory).title as string).includes(f[key])
                } else if (key === 'value' || key === 'remaining') {
                    // console.log("$", key, f[key], item[key]);
                    return f[key] == item[key];
                } else {
                    // console.log("*", key, f[key], item[key]);
                    return (item[key as keyof IBudget] as string).includes(f[key]);
                }
            }
            return true;
        })
        // console.log(budget);
        return NextResponse.json({ budget: budget, count: budget.length }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }
}

export async function POST(request: Request) {
    // Parse the request body
    const body: IBudget = await request.json();
    await dbconnect();

    try {
        const existingBudget = await Budget.findOne({code: body.code, action: 'init'});
        if (existingBudget) {
            const action = body.action === 'withdrawal' ? -1 : 1;
            existingBudget.remaining = (existingBudget.remaining as number) + action * body.value;
            await existingBudget.save();
        } else {
            body.remaining = body.value;
            body.action = 'init';
        }

        body.source = new Types.ObjectId(body.source);
        body.program = new Types.ObjectId(body.program);
        body.period = new Types.ObjectId(body.period);
        body.operator = new Types.ObjectId(body.operator);
        const newBudget = await Budget.create(body);
        return NextResponse.json({ budget: newBudget }, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}

export async function PATCH(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { _id, data } = body;
    await dbconnect();

    try {
        const newBudget = await Budget.findByIdAndUpdate(_id, data, {new: true});
        return NextResponse.json({ budget: newBudget}, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}

export async function DELETE(request: Request) {
    // Parse the request body
    const body = await request.json();
    const { _id, deleteSub } = body;
    await dbconnect();

    try {
        console.log(_id);
        const deleted = await Budget.findByIdAndDelete(_id);
        const response = { budget: deleted, sub: {} };
        if (deleted && deleted?.action !== 'init') {
            const mainBudget = await Budget.findOne({code: deleted?.code});
            const multiplier = deleted.action === 'withdrawal' ? 1 : -1;
            if (mainBudget) {
                const updatedRemaining = (mainBudget.remaining || 0) + (multiplier * deleted.value);
                mainBudget.remaining = updatedRemaining;
                await mainBudget.save();
            }

        }
        if (deleteSub && deleted) {
            const subrecords = await Budget.deleteMany({code: deleted.code});
            response.sub = subrecords;
        }
        return NextResponse.json(response, {status: 201});
    } catch (error) {
        return NextResponse.json({ error }, {status: 401});
    }

}
