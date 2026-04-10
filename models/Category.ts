import mongoose, { models } from "mongoose"

export interface ICategory {
    _id:mongoose.Types.ObjectId
    name:string
    createdAt:Date
    updatedAt:Date
}

const categorySchema = new mongoose.Schema<ICategory>({
    name:{
        type:String,
        required:true
    }
},{timestamps:true})

const Category = models?.Category || mongoose.model<ICategory>("Category",categorySchema);

export default Category;