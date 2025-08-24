import aws from 'aws-sdk';
import { Logger } from './logger';

aws.config.update({ region: 'us-east-1' });
const s3 = new aws.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer) => {
  try {
    const params = { Bucket: bucketName, Key: key, Body: body };
    await s3.upload(params).promise();
    Logger.info('File uploaded successfully:', key);
  } catch (error) {
    Logger.error('Error uploading file:', error);
  }
};

export const downloadFile = async (bucketName: string, key: string) => {
  try {
    const params = { Bucket: bucketName, Key: key };
    const data = await s3.getObject(params).promise();
    return data.Body;
  } catch (error) {
    Logger.error('Error downloading file:', error);
    return null;
  }
};