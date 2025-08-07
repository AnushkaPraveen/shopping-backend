const express = require('express');
const mongoose = require('mongoose');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');

const port = 8080;
const itemRoutes = require('./routes/itemRoutes');
app.use(bodyParser.json());
app.use(cors());
const mongoURL='mongodb+srv://anushkapraveen98:ZrpHUlO1A59AOQbC@shoppinglist.sbpfxwo.mongodb.net/shoppingList?retryWrites=true&w=majority'

mongoose.connect(mongoURL);
const db =mongoose.connection;
db.on('error',console.error.bind(console, "MongoDb connection error"));
db.once('open',()=>{console.log('connected to MongoDB')

})

app.use('/item',itemRoutes)

// Define a route for GET requests to the root URL
app.get('/yes', (req, res) => {
  res.send('Hello World from Express!');
});

app.get('/no', (req, res) => {
  res.send(' Bye World! ');
});


app.post('/new', (req, res) => {
  res.send(' New World! ');
});

app.get('/kottu/:type/:portion', (req, res) => {
  res.send(`kottu type ${req.params.type} ${req.params.portion}`);
});

app.get('/kottu', (req, res) => { 
    const {type, size} = req.query
  res.send(`kottu type ${type} ${size}`);
});

// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
}); 