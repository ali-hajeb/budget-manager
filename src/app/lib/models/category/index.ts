import mongoose, { Model, Schema } from "mongoose";

export interface ICategory {
    _id?: string;
    title: string;
    context: string;
}

const categorySchema = new Schema<ICategory>({
    title: {
        type: String,
    },
    context: {
        type: String,
    }
});

const Category: Model<ICategory> = mongoose.models.Category || mongoose.model("Category", categorySchema);

export default Category;
