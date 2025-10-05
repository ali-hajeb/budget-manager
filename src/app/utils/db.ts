import Dexie, { EntityTable } from "dexie";
import { ICategory } from "../lib/models/category";
import { IBudget } from "../lib/models/budget";

export const db = new Dexie('sambadb') as Dexie & {
    category: EntityTable<ICategory, '_id'>;
    budget: EntityTable<IBudget, '_id'>;
}
