import { connectToMongoDB } from "@/lib/db";
import Category from "@/models/Category";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest){
    try {
        const {name} = await request.json();
        if(!name){
            return NextResponse.json(
                {error:"Enter a valid category name"},
                {status:400}
            )
        }
        connectToMongoDB();
        const existedCategory = await Category.findOne({name});
        if(existedCategory){
             return NextResponse.json(
                {error:"Category already exists"},
                {status:401}
            )
        }
        await Category.create({name});
        return NextResponse.json(
            {message:"category successfully created"},
            {status:201}
        )
    } catch (error) {
        return NextResponse.json(
            {error:"Internal Error"},
            {status:500}
        )
    }
}