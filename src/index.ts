import express from 'express';
import config from './config/config';
import bodyParser from 'body-parser';
import imagesRoutes from './routes/imagesRoutes';
import healthcheckRoutes from './routes/healthcheckRoutes';
const app = express();
app.use(bodyParser.json());

imagesRoutes(app);
healthcheckRoutes(app);

// Start the server
app.listen(config.port, async () => {
  console.log(`Server is running on port ${config.port}`);
});

export default app