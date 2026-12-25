const express = require('express');
const app = express();
const PORT = 3000;

// ✅ This lets us read JSON data sent from Postman/frontend
app.use(express.json());

// 📦 IN-MEMORY STORAGE — acts like a temporary database
let products = [];
let nextId = 1; // Auto-incrementing ID

//  POST — Create a New Product
app.post('/api/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  const newProduct = {
    id: nextId++,
    name: name,
    price: price,
    description: description || ''
  };

  products.push(newProduct);
  // Return 201 = "Created" status
  res.status(201).json(newProduct);
});



// GET — Get ALL Products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// GET — Get ONE Product by ID

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});


// PUT — Update a Product
app.put('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === productId);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found!' });
  }

  products[index] = {
    id: productId,
    name: req.body.name,
    price: req.body.price,
    description: req.body.description
  };

  res.json(products[index]);
});

// DELETE — Remove a Product

app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = products.length;

  products = products.filter(p => p.id !== id);

  if (products.length === initialLength) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json({ message: 'Product deleted successfully' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});