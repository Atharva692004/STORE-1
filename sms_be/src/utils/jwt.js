import jwt from 'jsonwebtoken';

// Create JWT access token
export const createAccessToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  
  // Check if JWT_SECRET exists
  if (!secret) {
    console.error('ERROR: JWT_SECRET is not defined in environment variables!');
    throw new Error('JWT_SECRET is not configured');
  }
  
  const expiresIn = process.env.JWT_EXPIRES_IN || '30m';
  
  return jwt.sign(payload, secret, {
    expiresIn: expiresIn
  });
};

// Verify JWT token
export const verifyToken = (token) => {
  const secret = process.env.JWT_SECRET;
  
  // Check if JWT_SECRET exists
  if (!secret) {
    console.error('ERROR: JWT_SECRET is not defined in environment variables!');
    throw new Error('JWT_SECRET is not configured');
  }
  
  return jwt.verify(token, secret);
};
