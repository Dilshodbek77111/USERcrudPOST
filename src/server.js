const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const mainRouter = require('./routes/main.routes');


const app = express();
app.use(express.json());
app.use('/api', mainRouter);



const bootstrap = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is runnign on ${PORT}-port`));
    } catch (error) {
        console.log("DB connect error");
    }
};

bootstrap()