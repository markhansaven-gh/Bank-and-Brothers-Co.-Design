const express = require('express');
const cors = require('cors');  // Import the cors package
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 3333;

// We need to use the cors library in order to use a unique port as compared to the front end
  // server runs on 3333 and front end is on 3000.
app.use(cors());

// Using the sqlite3 api, we can connect now with our database. Because we're using sqlite, 
  // this is a file right here on our 'server' called banking.db. 
    // To seed the database, I've used 'DB Browser for SQ Lite' installed on Windows, opened it and 
      // written out some default data...
const db = new sqlite3.Database('banking.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Our basic route for our server.
app.get('/', (req, res) => {
    res.send('RUNNING SERVER AND SERVING DATABASE AT PORT 3333');
  });

// You can actually visit this when the server runs at localhost:3333/api/transactions. 
app.get('/api/transactions', (req, res) => {

  // The all() function in SQLite3 takes the query, we pass in blank parameters, and for the 3rd parameter, 
                                                                  // a callback function that receives the data as 'rows':
  db.all('SELECT * FROM transactions', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {

      // res.json is the 'response' object's 'json()' function. 
        // this function will send a json reponse to the client (browser). 
          // if we navigate then to localhost:3333/api/transactions, 
          // we will actually see the json data 'rows' displayed (not an html page). 
          // This confused me a bit at first, but the app doesn't generate any html here, this is the backend, 
          // it sends the json object to the browser kind of like if it's sending an object to the borwser.
      res.json(rows);
    }
  });
});


// Listen at port 3333, which will set the server to running:
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
