import mongoose, { models, Schema } from "mongoose"
export interface IBook {
    _id:mongoose.Types.ObjectId,
    name:string,
    description:string,
    imageUrl:string,
    linkUrl:string,
    category: mongoose.Types.ObjectId,
    createdAt:Date,
    updatedAt:Date
}
const bookSchema = new mongoose.Schema<IBook>({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    imageUrl:{
        type:String,
        required:true
    },
    linkUrl:{
        type:String,
        required:true
    },
    category:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:'Category'
    },
    
},{timestamps:true})

const Book = models?.Book || mongoose.model<IBook>("Book",bookSchema);

export default Book;