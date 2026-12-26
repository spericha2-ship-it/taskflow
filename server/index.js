const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'TaskFlow API is running successfully',
  });
});

// Health check
app.get('/api/health', (req, res) => {
  const isConnected =
    mongoose.connection.readyState === 1;

  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? 'OK' : 'ERROR',
    message: 'TaskFlow backend health check',
    database: isConnected
      ? 'Connected'
      : 'Disconnected',
  });
});

// Task CRUD routes
app.use('/api/tasks', taskRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

// Error handling
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Invalid JSON request',
    });
  }

  console.error(error.message);

  res.status(500).json({
    message: 'Internal server error',
  });
});

// Connect MongoDB and start server
const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from .env');
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('MongoDB connected successfully');
    console.log(`Database: ${mongoose.connection.name}`);

    app.listen(PORT, (error) => {
      if (error) {
        console.error(
          'Server startup failed:',
          error.message
        );
        process.exit(1);
      }

      console.log(
        `TaskFlow server running on port ${PORT}`
      );

      console.log(
        `API URL: http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      'MongoDB connection failed:',
      error.message
    );

    process.exit(1);
  }
};

startServer();