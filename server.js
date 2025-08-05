const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname)); // Serve static files (html, css, js)
app.use(express.json());

// Utility functions for file-based storage
function readJSON(file) {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, file)));
  } catch {
    return [];
  }
}
function writeJSON(file, data) {
  fs.writeFileSync(path.join(__dirname, file), JSON.stringify(data, null, 2));
}

// --- User Registration ---
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.json({ success: false, message: 'Missing fields' });

  let users = readJSON('users.json');
  if (users.find(u => u.username === username)) {
    return res.json({ success: false, message: 'Username already exists' });
  }
  users.push({ username, password });
  writeJSON('users.json', users);
  res.json({ success: true, message: 'Registration successful' });
});

// --- User Login ---
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  let users = readJSON('users.json');
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.json({ success: false, message: 'Invalid username or password' });
  }
});

// --- Book Appointment ---
app.post('/api/appointments', (req, res) => {
  const { username, doctor, specialty } = req.body;
  if (!username || !doctor || !specialty) {
    return res.json({ success: false, message: 'Missing data' });
  }
  let appointments = readJSON('appointments.json');
  const newAppointment = {
    id: Date.now().toString(),
    username,
    doctor,
    specialty,
    date: new Date().toISOString()
  };
  appointments.push(newAppointment);
  writeJSON('appointments.json', appointments);
  res.json({ success: true, message: 'Appointment booked!', appointment: newAppointment });
});

// --- Get Appointments for a User ---
app.get('/api/appointments/:username', (req, res) => {
  let appointments = readJSON('appointments.json');
  res.json(appointments.filter(a => a.username === req.params.username));
});

// --- Place Pharmacy Order ---
app.post('/api/orders', (req, res) => {
  const { username, items } = req.body;
  if (!username || !Array.isArray(items)) {
    return res.json({ success: false, message: 'Missing data' });
  }
  let orders = readJSON('orders.json');
  const newOrder = {
    id: Date.now().toString(),
    username,
    items,
    date: new Date().toISOString(),
    status: 'Placed'
  };
  orders.push(newOrder);
  writeJSON('orders.json', orders);
  res.json({ success: true, message: 'Order placed!', order: newOrder });
});

// --- Get Orders for a User ---
app.get('/api/orders/:username', (req, res) => {
  let orders = readJSON('orders.json');
  res.json(orders.filter(o => o.username === req.params.username));
});

// --- Fallback: Serve index.html for unknown routes (for SPA navigation) ---
app.get('/{*splat}', (req, res) => { // <-- Express 5+ catch-all route
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
