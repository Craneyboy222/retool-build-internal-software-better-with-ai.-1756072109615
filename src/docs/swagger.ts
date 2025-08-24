import { SwaggerUI } from 'swagger-ui-express';
import swaggerDocument from './openapi.yaml';

export const swaggerSetup = (app) => {
  app.use('/api-docs', SwaggerUI.serve, SwaggerUI.setup(swaggerDocument));
};