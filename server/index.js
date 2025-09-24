// import express from 'express';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import rateLimit from 'express-rate-limit';
// import http from 'http';
// import { Server } from 'socket.io';
// import axios from 'axios';
// import cors from 'cors';
// import helmet from 'helmet';
// import hpp from 'hpp';


//  // Import routes
// import doctorRoutes from './routes/doctorRoutes.js';
// import patientRoutes from './routes/patientRoutes.js';
// import appointmentRoutes from './routes/AppointmentBookingRoutes.js';
// import serviceProviderRoutes from './routes/ServiceRoutes.js';

//  // Load environment variables FIRST
//  dotenv.config();

//  // Validate required environment variables
// const requiredEnvVars = [
//   'DATABASE_URL',
//   'JWT_SECRET',
//   'CLIENT_URL',
//   'OPENAI_API_KEY',
//   'GOOGLE_CLOUD_API_KEY',
//   'PORT',
//   'EMAIL_SERVICE',
//   'EMAIL_USER',
//   'EMAIL_PASS',
// ];

// const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);
// if (missingEnvVars.length > 0) {
//   console.error(`❌ Missing required environment variables: ${missingEnvVars.join(', ')}`);
//   process.exit(1);
// }

// // Initialize Express app
// const app = express();
// const server = http.createServer(app);

// // Configure CORS
// const corsOptions = {
//   origin: [
//     'http://localhost:5173',
//     process.env.CLIENT_URL
//   ].filter(Boolean), // Remove any falsy values
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true,
//   optionsSuccessStatus: 200
// };

// // Apply security middleware
// app.use(cors(corsOptions));
// app.use(helmet());
// app.use(hpp());
// app.use(express.json({ limit: '10kb' }));
// app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// // Rate limiting
// const authLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 50,
//   message: 'Too many authentication requests, please try again later',
//   standardHeaders: true,
//   legacyHeaders: false,
// });

// const apiLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100,
//   message: 'Too many requests from this IP, please try again later',
//   standardHeaders: true,
//   legacyHeaders: false,
// });

// // Apply rate limiting to appropriate routes
// app.use('/api/auth', authLimiter);
// app.use('/api', apiLimiter);

//  // Use routes
// app.use('/api/auth', authLimiter);
// app.use('/api', apiLimiter);
// app.use('/api/doctors', doctorRoutes);
// app.use('/api/patients', patientRoutes);
// app.use('/api/appointments', appointmentRoutes);
// app.use('/api/services', serviceProviderRoutes);

// // Initialize Socket.IO with CORS configuration
// const io = new Server(server, {
//   cors: corsOptions
// });

// // OpenRouter API endpoint
// app.post('/api/openrouter', apiLimiter, async (req, res) => {
//   try {
//     const { data } = await axios.post(
//       'https://openrouter.ai/api/v1/chat/completions',
//       req.body,
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//           'Content-Type': 'application/json',
//         },
//       }
//     );
//     res.json(data);
//   } catch (error) {
//     console.error('OpenRouter API error:', error.message);
//     const statusCode = error.response?.status || 500;
//     const errorMessage = error.response?.data?.error || 'Failed to process OpenRouter request';
//     res.status(statusCode).json({ error: errorMessage });
//   }
// });

// // Health check endpoint
// app.get('/api/health', (req, res) => {
//   res.status(200).json({
//     status: 'healthy',
//     timestamp: new Date().toISOString(),
//     database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
//     environment: process.env.NODE_ENV || 'development',
//   });
// });

// // MongoDB connection
// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.DATABASE_URL, {
//       retryWrites: true,
//       w: 'majority',
//       serverSelectionTimeoutMS: 5000,
//       socketTimeoutMS: 45000,
//     });
//     console.log('✅ MongoDB connected successfully');
//   } catch (err) {
//     console.error('❌ MongoDB connection error:', err.message);
//     process.exit(1);
//   }
// };

// // MongoDB connection events
// mongoose.connection.on('connected', () => {
//   console.log('📊 MongoDB connection established');
// });

// mongoose.connection.on('error', (err) => {
//   console.error('❌ MongoDB connection error:', err);
// });

// mongoose.connection.on('disconnected', () => {
//   console.warn('⚠️ MongoDB connection disconnected');
// });

// // Socket.io connection
// io.on('connection', (socket) => {
//   console.log(`🔌 New socket connection: ${socket.id}`);

//   socket.on('disconnect', () => {
//     console.log(`🔌 Socket disconnected: ${socket.id}`);
//   });
// });

// // Graceful shutdown
// const shutdown = async () => {
//   console.log('🛑 Shutting down server...');
  
//   try {
//     await new Promise((resolve) => io.close(resolve));
//     console.log('🔌 Socket.IO server closed');
    
//     await mongoose.connection.close(false);
//     console.log('📊 MongoDB connection closed');
    
//     await new Promise((resolve) => server.close(resolve));
//     console.log('🚀 Server closed');
    
//     process.exit(0);
//   } catch (err) {
//     console.error('❌ Error during shutdown:', err);
//     process.exit(1);
//   }
// };

// process.on('SIGINT', shutdown);
// process.on('SIGTERM', shutdown);

// // Start server
// const startServer = async () => {
//   await connectDB();
  
//   const PORT = parseInt(process.env.PORT, 10) || 4000;
//   server.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//     console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
//     console.log(`🔗 Client URL: ${process.env.CLIENT_URL}`);
    
//     const dbUrl = new URL(process.env.DATABASE_URL);
//     console.log(`🗄️ Database: ${dbUrl.hostname}`);
//   });
// };

// startServer().catch((err) => {
//   console.error('❌ Failed to start server:', err);
//   process.exit(1);
// });













import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import http from 'http';
import { Server } from 'socket.io';
import axios from 'axios';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';

// Import routes
import doctorRoutes from './routes/doctorRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import appointmentRoutes from './routes/AppointmentBookingRoutes.js';
import serviceProviderRoutes from './routes/ServiceRoutes.js';

// Load environment variables FIRST
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
  'DATABASE_URL',
  'JWT_SECRET',
  'CLIENT_URL',
  'OPENAI_API_KEY',
  'GOOGLE_CLOUD_API_KEY',
  'PORT',
  'EMAIL_SERVICE',
  'EMAIL_USER',
  'EMAIL_PASS',
];

const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);
if (missingEnvVars.length > 0) {
  console.error(`❌ Missing required environment variables: ${missingEnvVars.join(', ')}`);
  process.exit(1);
}

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Configure CORS
const corsOptions = {
  origin: [
    'http://localhost:5173', // Existing frontend
    'http://localhost:5200', // New admin frontend
    process.env.CLIENT_URL,
  ].filter(Boolean),
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200,
};

// Apply security middleware
app.use(cors(corsOptions));
app.use(helmet());
app.use(hpp());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50,
  message: 'Too many authentication requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiting to appropriate routes
app.use('/api/auth', authLimiter);
app.use('/api', apiLimiter);

// Use routes
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/services', serviceProviderRoutes);

// Initialize Socket.IO with CORS configuration
const io = new Server(server, {
  cors: corsOptions,
});

// OpenRouter API endpoint
app.post('/api/openrouter', apiLimiter, async (req, res) => {
  try {
    const { data } = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      req.body,
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    res.json(data);
  } catch (error) {
    console.error('OpenRouter API error:', error.message);
    const statusCode = error.response?.status || 500;
    const errorMessage = error.response?.data?.error || 'Failed to process OpenRouter request';
    res.status(statusCode).json({ error: errorMessage });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    environment: process.env.NODE_ENV || 'development',
  });
});

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL, {
      retryWrites: true,
      w: 'majority',
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// MongoDB connection events
mongoose.connection.on('connected', () => {
  console.log('📊 MongoDB connection established');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ MongoDB connection disconnected');
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log(`🔌 New socket connection: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`);
  });
});

// Graceful shutdown
const shutdown = async () => {
  console.log('🛑 Shutting down server...');

  try {
    await new Promise((resolve) => io.close(resolve));
    console.log('🔌 Socket.IO server closed');

    await mongoose.connection.close(false);
    console.log('📊 MongoDB connection closed');

    await new Promise((resolve) => server.close(resolve));
    console.log('🚀 Server closed');

    process.exit(0);
  } catch (err) {
    console.error('❌ Error during shutdown:', err);
    process.exit(1);
  }
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Start server
const startServer = async () => {
  await connectDB();

  const PORT = parseInt(process.env.PORT, 10) || 4000;
  server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 Client URL: ${process.env.CLIENT_URL}`);
    console.log(`🔗 Admin Frontend: http://localhost:5200`);
    console.log(`🔗 User Frontend: http://localhost:5173`);

    const dbUrl = new URL(process.env.DATABASE_URL);
    console.log(`🗄️ Database: ${dbUrl.hostname}`);
  });
};

startServer().catch((err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});
