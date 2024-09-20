import { Request, Response } from 'express';
import { imagesService } from '../services/imagesService';

export class ImagesController {
  async getPresignedUrl(req: Request, res: Response) {
    try {
      const fileExtension = req.query.fileExtension as string;
      if (!fileExtension) {
        const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff'];
        if (!fileExtension || !validExtensions.includes(fileExtension.toLowerCase())) {
          return res.status(400).json({ error: 'Valid image file extension is required' });
        }
      }
      
      const { url, key } = await imagesService.getPresignedUrlForUpload(fileExtension);
      res.json({ url, key });
    } catch (error) {
      console.error('Error in getPresignedUrl:', error);
      res.status(500).json({ error: 'Failed to generate presigned URL' });
    }
  }
}

export const imagesController = new ImagesController();