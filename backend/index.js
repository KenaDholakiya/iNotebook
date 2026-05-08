const express = require('express');
var cors = require('cors');

const connectToMongo = require('./db');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

//Available Routes
app.use(express.json()); // Middleware to parse JSON bodies
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));
// Routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Connect to MongoDB first, THEN start server
connectToMongo().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error);
});