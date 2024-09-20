import { Express } from 'express';
import { imagesController } from '../controllers/imagesController';

export default function (app: Express) {

    app.get('/images/upload', imagesController.getPresignedUrl);

}