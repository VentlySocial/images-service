import dotenv from 'dotenv';

dotenv.config();

export default {
  nodeEnv: process.env.NODE_ENV || 'local',
  port: process.env.PORT || 3002,
  awsRegion: process.env.AWS_REGION || 'us-west-2',
  jwtSecretKey: JSON.parse(process.env.jwt_secret_key || '{"SecretKey": "DEV"}')['SecretKey'],
  imagesBucketName: process.env.IMAGES_BUCKET_NAME || 'vently-raw-images-dev'
}; 