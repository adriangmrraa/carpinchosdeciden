const express = require('express');
const cors = require('cors');
const projectRoutes = require('./routes/projects');
const voteRoutes = require('./routes/votes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server
}));
app.use(express.json());

// Routes
app.use('/api/projects', projectRoutes);
app.use('/api/projects', voteRoutes);

// Initialize DB and start server
(async () => {
  const { initDb } = require('./db/lowdb');
  await initDb();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();