const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

/* -------- CREATE -------- */
app.post('/products', (req, res) => {
  const { name, price } = req.body;

  db.query(
    'INSERT INTO products (name, price) VALUES (?, ?)',
    [name, price],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Product Added");
    }
  );
});

/* -------- READ -------- */
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

/* -------- UPDATE -------- */
app.put('/products/:id', (req, res) => {
  const { name, price } = req.body;
  const { id } = req.params;

  db.query(
    'UPDATE products SET name=?, price=? WHERE id=?',
    [name, price, id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Product Updated");
    }
  );
});

/* -------- DELETE -------- */
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM products WHERE id=?',
    [id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Product Deleted");
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});