import express from 'express';
import mongoose from 'mongoose';
import { router } from './routes/booksRoutes.js';
import { requestLogger } from './middleware/logger.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use('/api/books', router);

app.use(notFound);
app.use(errorHandler);

mongoose.connect('mongodb://localhost:27017/Online-Book')
    .then(() => {
        console.log('MongoDb Connected Successfully.');
        app.listen(3000, () => {
            console.log('server is running on port 3000');
        });
    })
    .catch(err => {
        console.log(err);
    });