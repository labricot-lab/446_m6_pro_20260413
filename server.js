// 2e edition_iterating

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// =======================================
// CHANGE 1: Serve static files from 'public' folder
// Previously: app.use(express.static(__dirname));
app.use(express.static(__dirname));
// =======================================

// Connect to SQLite database
const db = new sqlite3.Database('./cart.db', (err) => {
  if (err) console.error(err.message);
  console.log("Connected to SQLite database.");
});

// Create cart table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id INTEGER
  )
`);

// API endpoint to add item to cart
app.post('/cart', (req, res) => {
  console.log("🔥 /cart hit"); 
  const itemId = req.body.id;
  console.log("Item added:", itemId);

  db.run(
    "INSERT INTO cart(item_id) VALUES(?)",
    [itemId],
    function(err){
      if(err){
        return res.status(500).json({error: err.message});
      }
      // Return full cart after insertion
      db.all("SELECT * FROM cart", [], (err, rows) => {
        // CHANGE 2: Add error check before sending response
        if(err){
          return res.status(500).json({error: err.message});
        }
        res.json({cart: rows});
      });
    }
  );
});

// =======================================
// CHANGE 3: Serve main HTML from 'public' folder
// Previously: res.sendFile(path.join(__dirname, 'productList.html'));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'productList.html'));
});
// =======================================

// Start server
app.listen(3000, '0.0.0.0', () => {
  console.log("Server running on port 3000");
});
