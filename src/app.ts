import express from 'express';
import { json, urlencoded } from 'body-parser';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  // Authentication logic here
  res.send({ token: 'fake-jwt-token' });
});

export default app;