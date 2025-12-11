
const express = require('express');
const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Arun Kumar" },
  { id: 2, name: "Rahul" }
];

// Home route
app.get('/', (req, res) => {
  res.send("Simple Node.js Project Running!");
});

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Add new user
app.post('/users', (req, res) => {
  const newUser = { id: Date.now(), name: req.body.name };
  users.push(newUser);
  res.json({ message: "User added", user: newUser });
});

// Delete user
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ message: "User deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
