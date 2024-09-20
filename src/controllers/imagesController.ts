import { Request, Response } from 'express';
import { imagesService } from '../services/imagesService';

export class ImagesController {
  async getPresignedUrl(req: Request, res: Response) {
    try {
      const fileExtension = req.query.ext as string;
      if (!fileExtension) {
        const validExtensions = ['jpg', 'jpeg'];
        if (!fileExtension || !validExtensions.includes(fileExtension.toLowerCase())) {
          return res.status(400).json({ error: 'Valid image file extension is required' });
        }
      }
      
      const { url, uuid } = await imagesService.getPresignedUrlForUpload(fileExtension);
      res.json({ url, uuid });
    } catch (error) {
      console.error('Error in getPresignedUrl:', error);
      res.status(500).json({ error: 'Failed to generate presigned URL' });
    }
  }
}

export const imagesController = new ImagesController();