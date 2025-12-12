import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import ejs from 'ejs';
import { config } from 'dotenv';

import indexRouter from './routes/index.js';
import connectDB from './config/database.config.js';

//App 
const app = express();
config();

//Connect to Database
connectDB();

//Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set('views', './views');

app.use('/', indexRouter);


export default app;