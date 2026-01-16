import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Configuration object
const config = {
  port: process.env.PORT || 8000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '30m',
  databaseUrl: process.env.DATABASE_URL,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000'
};

// Check required environment variables
const requiredEnvVars = ['JWT_SECRET', 'DATABASE_URL'];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`ERROR: ${envVar} is not defined in .env file!`);
    console.error('Please check your .env file and restart the server.');
    process.exit(1);
  }
}

console.log('✅ Environment variables loaded successfully');

export default config;
