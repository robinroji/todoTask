const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


const userRoute =  require('./Routes/userRoutes')


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use('/',userRoute);


mongoose.connect('mongodb://127.0.0.1:27017/todoTask')
  .then(() => {
    console.log('Database Connected');

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch((err) => {
    console.log('Database Connection Failed');
    console.log(err);
  });