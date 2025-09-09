const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

module.exports = app;

// Add middleware for handling CORS requests from index.html
app.use(cors());

// Add middleware for parsing request bodies here:
app.use(bodyParser.json());

// Add logging middleware
app.use(morgan('short', { stream: fs.createWriteStream('./app.log', { flags: 'a' }) }));

// Serve up static files from the 'public' folder
app.use(express.static('public'));

// Mount your existing apiRouter below at the '/api' path.
const apiRouter = require('./server/api');
app.use('/api', apiRouter);

