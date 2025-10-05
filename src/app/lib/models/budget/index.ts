import mongoose, { Model, Schema, Types } from "mongoose";

export interface IBudgetDescItem {
    title: string;
    value: string;
}

export interface IBudgetDesc {
    desc: string | null;
    items: IBudgetDescItem[];
}

export interface IBudget {
    _id?: string;
    source: string | Types.ObjectId;
    program: string | Types.ObjectId;
    period: string | Types.ObjectId;
    operator: string | Types.ObjectId;
    date: string;
    code: string;
    action: 'init' | 'deposit' | 'withdrawal';
    value: number;
    remaining?: number;
    desc: IBudgetDesc;
}

const budgetSchema = new Schema({
    source: {
        type: Types.ObjectId,
        ref: 'Category',
    },
    program: {
        type: Types.ObjectId,
        ref: 'Category',
    },
    period: {
        type: Types.ObjectId,
        ref: 'Category',
    },
    operator: {
        type: Types.ObjectId,
        ref: 'Category',
    },
    date: {
        type: String
    },
    code: {
        type: String
    },
    action: {
        type: String,
        enum: ['deposit', 'withdrawal', 'init'],
    },
    value: {
        type: Number
    },
    remaining: {
        type: Number,
        default: 0
    },
    desc: {
        desc: {
            type: String
        },
        items: [
            {
                title: {
                    type: String,
                },
                value: {
                    type: String,
                }
            }
        ],
    }

});

const Budget: Model<IBudget> = mongoose.models.Budget || mongoose.model("Budget", budgetSchema);

export default Budget;
