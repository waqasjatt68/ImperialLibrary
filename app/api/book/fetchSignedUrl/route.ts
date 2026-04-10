import { S3 } from "aws-sdk";
import { NextRequest, NextResponse } from "next/server";

const s3 = new S3({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
  signatureVersion: 'v4',
});

export async function POST(request: NextRequest){
    try {
    const { key } = await request.json();

    if (!key) {
      return NextResponse.json({ error: 'Missing file key' }, { status: 400 });
    }

    const params = {
      Bucket: process.env.AWS_S3_BUCKET_NAME!,
      Key: key,
      Expires: 60, // Link expires in 60 seconds
    };

    const url = await s3.getSignedUrlPromise('getObject', params);

    return NextResponse.json({ url });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: `Failed to generate signed URL: ${error}` },
      { status: 500 }
    );
  }
}