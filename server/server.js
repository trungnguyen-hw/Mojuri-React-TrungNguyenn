const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Paths to database files
const productsPath = path.join(__dirname, 'products.json');
const usersPath = path.join(__dirname, 'users.json');
const ordersPath = path.join(__dirname, 'orders.json');

// Helper to read JSON files
const readData = (filePath, defaultData = []) => {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
      return defaultData;
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return defaultData;
  }
};

// Helper to write JSON files
const writeData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing to ${filePath}:`, error);
  }
};

// --- API ROUTES ---

// 1. Get all products (with optional filtering)
app.get('/api/products', (req, res) => {
  let products = readData(productsPath);
  
  const { category, minPrice, maxPrice, search, sort } = req.query;

  // Filter by category
  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  // Filter by price range
  if (minPrice) {
    products = products.filter(p => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    products = products.filter(p => p.price <= parseFloat(maxPrice));
  }

  // Filter by search query
  if (search) {
    const query = search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query)
    );
  }

  // Sort
  if (sort) {
    if (sort === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      products.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }
  }

  res.json(products);
});

// 2. Get single product
app.get('/api/products/:id', (req, res) => {
  const products = readData(productsPath);
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// 3. User Register
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const users = readData(usersPath);
  const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

  if (userExists) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  const newUser = {
    id: Date.now().toString(),
    email,
    password, // In production, hash passwords!
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  writeData(usersPath, users);

  res.status(201).json({ 
    message: 'User registered successfully',
    user: { id: newUser.id, email: newUser.email }
  });
});

// 4. User Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const users = readData(usersPath);
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({
    message: 'Login successful',
    user: { id: user.id, email: user.email }
  });
});

// 5. Place an Order
app.post('/api/orders', (req, res) => {
  const { checkoutData, cartItems, subtotal, total, user } = req.body;

  if (!checkoutData || !cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: 'Invalid order data' });
  }

  const orders = readData(ordersPath);
  
  const newOrder = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    user: user || 'guest',
    checkoutData,
    cartItems,
    subtotal,
    total,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  writeData(ordersPath, orders);

  res.status(201).json({
    message: 'Order placed successfully',
    orderId: newOrder.id,
    order: newOrder
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
