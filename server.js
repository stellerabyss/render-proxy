import express from 'express';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Render
app.use('/', createProxyMiddleware({
  target: 'https://n8n-sab.onrender.com',
  changeOrigin: true,
}));

app.listen(process.env.PORT || 5001, () => {
  console.log('CORS proxy running on port', process.env.PORT || 5001);
});
