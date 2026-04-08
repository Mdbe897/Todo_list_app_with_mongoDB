const express = require("express");
const app = express();
const routerList = require('./router/listRouter');
const connectDB = require('./config/db');
require("dotenv").config();

app.use(express.json());

// connect DB
connectDB();

app.use('/api', routerList);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});