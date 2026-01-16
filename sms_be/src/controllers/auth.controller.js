import * as authService from '../services/auth.service.js';

// Register new user
export const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    res.status(201).json(result);
  } catch (error) {
    // Log error for debugging
    console.error('Register error:', error.message);
    
    // Send error response
    res.status(400).json({ 
      error: error.message 
    });
  }
};

// Login user
export const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    res.json(result);
  } catch (error) {
    // Log error for debugging
    console.error('Login error:', error.message);
    
    // Send error response
    res.status(401).json({ 
      error: error.message 
    });
  }
};
