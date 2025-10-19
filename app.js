import { config } from 'dotenv';
config({ path: './config/.env' }); // ⚠️ MUST be first

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import { connectDb } from './Db/dbConnection.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';
import authRouter from './router/authRouter.js';
import reportRouter from './router/reportRouter.js';
import vitalRouter from './router/vitalRouter.js';

const app = express();

// Middlewares
app.use(cors({
    origin: [process.env.FRONTEND_URI],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ 
    useTempFiles: true,
    tempFileDir: "/tmp/",
}));

// Connect to Database
connectDb();

// Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/reports', reportRouter);
app.use('/api/v1/vitals', vitalRouter);

// Error Middleware (should be last)
app.use(errorMiddleware);

export default app;
