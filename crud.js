const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON data from requests
app.use(express.json());

// Sample in-memory "database"
let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' }
];

// CREATE: Add a new user
app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  users.push(newUser);
  res.status(201).json({ message: 'User added successfully', user: newUser });
});

// READ: Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// READ (Single User): Get user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

// UPDATE: Update user by ID
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  res.json({ message: 'User updated successfully', user });
});

// DELETE: Remove user by ID
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.json({ message: 'User deleted successfully' });
});

// Default route
app.get('/', (req, res) => {
  res.send('<h2>Welcome to the Express CRUD API!</h2><p>Use /users endpoints to interact.</p>');
});

app.listen(port, () => {
  console.log(`CRUD server running at http://localhost:${port}`);
});
