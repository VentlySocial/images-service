import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { v4 as uuidv4 } from 'uuid';
import config from '../config/config';
export class ImagesService {
  private s3Client: S3Client;
  private bucketName: string;

  constructor() {
    this.s3Client = new S3Client({
      region: config.awsRegion
    });
    this.bucketName = config.imagesBucketName;
  }

  async getPresignedUrlForUpload(fileExtension: string): Promise<{ url: string; uuid: string }> {
    const uuid = uuidv4()
    const key = `${uuid}.${fileExtension}`;
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      ContentType: `image/${fileExtension}`
    });

    try {
      const url = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
      return { url, uuid: uuid + "." + fileExtension };
    } catch (error) {
      console.error('Error generating presigned URL:', error);
      throw new Error('Failed to generate presigned URL');
    }
  }
}

export const imagesService = new ImagesService();