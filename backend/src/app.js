import express from 'express';
import router from './routes/routes.js';
import cookieParser  from 'cookie-parser';
import errorMiddleware from "./middlewares/error.middleware.js";
import { corsMiddleware } from './middlewares/cors.middleware.js';

const app = express();

app.use(express.json());
app.use(corsMiddleware);
app.use(cookieParser());

app.use('/api', router);

app.use(errorMiddleware);

export default app;