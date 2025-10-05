import Dexie, { EntityTable } from "dexie";
import Budget from "../lib/models/budget";
import relationship from "dexie-relationships";

export interface ICategory {
    _id?: string;
    title: string;
    context: string;
}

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
    source: string;
    program: string;
    period: string;
    operator: string;
    date: string;
    code: string;
    action: 'init' | 'deposit' | 'withdrawal';
    value: number;
    remaining?: number;
    desc: IBudgetDesc;
}

const db = new Dexie('sambadb', {addons: [relationship]}) as Dexie & {
    category: EntityTable<ICategory, '_id'>
    budget: EntityTable<IBudget, '_id'>
}

db.version(1).stores({
    category: '++_id, title, context',
    budget: '++_id, source -> category._id, program -> category._id, period -> category._id, operator -> category._id, date, code, action, value, remaining, desc'
});

export { db };
