import { IBudget } from "../lib/models/budget";
import { ICategory } from "../lib/models/category";

export type CategoryType = 'source' | 'program' | 'period' | 'operator';

export interface IAllocationDesc {
    text: string | null;
    items: Record<string, string>[];
}

export interface IBudgetDescItem {
    title: string;
    value: string;
}

export interface IBudgetDesc {
    desc: string | null;
    items: [];
}

export interface IBudgetPopulated extends IBudget {
    source: ICategory;
    program: ICategory;
    period: ICategory;
    operator: ICategory;
}

