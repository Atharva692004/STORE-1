import prisma from '../lib/prisma.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { createAccessToken } from '../utils/jwt.js';

// Register new user
export const register = async (userData) => {
  const { name, email, password, role } = userData;

  // First check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: email }
  });

  if (existingUser) {
    throw new Error('User already exists');
  }

  // Hash the password before saving
  const hashedPassword = await hashPassword(password);

  // Create new user in database
  const user = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: hashedPassword,
      role: role || 'CUSTOMER' // default to CUSTOMER if not provided
    }
  });

  // Don't send password back to client
  const userWithoutPassword = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };

  // Create JWT token
  const token = createAccessToken({ userId: user.id, role: user.role });

  return { user: userWithoutPassword, token: token };
};

// Login existing user
export const login = async (credentials) => {
  const { email, password } = credentials;

  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email: email }
  });

  // Check if user exists
  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check if password is correct
  const isPasswordValid = await verifyPassword(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  // Create JWT token
  const token = createAccessToken({ userId: user.id, role: user.role });

  // Return user data without password
  const userResponse = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };

  return { user: userResponse, token: token };
};
