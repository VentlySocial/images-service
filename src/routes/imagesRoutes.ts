import express from 'express';
import { imagesController } from '../controllers/imagesController';

const router = express.Router();

router.get('/presigned-url', imagesController.getPresignedUrl);

export default router;