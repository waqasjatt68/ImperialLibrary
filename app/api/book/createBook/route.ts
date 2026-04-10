import { NextRequest, NextResponse } from "next/server";
import { S3 } from 'aws-sdk';
import Book from "@/models/Book";
import { connectToMongoDB } from "@/lib/db";

const s3 = new S3({
    region: process.env.AWS_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
});

const uploadOnBucket = async(file:File)=>{
    if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }
        const buffer = Buffer.from(await file.arrayBuffer());
        const fileName = `${Date.now()}-${file.name}`;

        if(!buffer || !fileName){
            return NextResponse.json(
                {error:'buffer and filename has issues'},
                {status:500}
            )
        }

        const params = {
            Bucket: process.env.AWS_S3_BUCKET_NAME!,
            Key: fileName,
            Body: buffer,
            ContentType: file.type,
            ACL: 'public-read',
        };
        
        const data = await s3.upload(params).promise();
        if(!data){
            return NextResponse.json(
                {error:'Error creating file url'},
                {status:500}
            )
        }
        return data.Location;
}

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const image = formData.get('image') as File;
        const name = formData.get('name') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as string;
        const fileData = await uploadOnBucket(file);
        const imageData = await uploadOnBucket(image);

        connectToMongoDB();
        await Book.create({
            name,
            description,
            category,
            imageUrl:imageData,
            linkUrl:fileData
        })

        return NextResponse.json(
            { message: 'book created successfully' },
            { status: 201 },
        )
    } catch (error) {
        return NextResponse.json(
            { error: `Internal Error: ${error}` },
            { status: 500 }
        )
    }
}