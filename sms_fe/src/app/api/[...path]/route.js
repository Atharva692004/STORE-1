import { NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000';

/**
 * Universal API Route Handler
 * 
 * This single route handles ALL API requests and forwards them to the Express backend.
 * It eliminates code redundancy and fixes 404 errors by using Next.js catch-all routes.
 * 
 * Features:
 * - Supports all HTTP methods (GET, POST, PUT, DELETE, PATCH)
 * - Forwards authentication headers
 * - Preserves query parameters
 * - Handles request/response bodies
 * - Provides detailed error messages
 * - Special handling for health check endpoint
 * 
 * Usage:
 * - Frontend calls: /api/auth/login → Backend: http://localhost:8000/api/auth/login
 * - Frontend calls: /api/products?page=1 → Backend: http://localhost:8000/api/products?page=1
 */
async function handleRequest(request, { params }) {
  try {
    // In Next.js 15+, params is a Promise that needs to be awaited
    const resolvedParams = await params;
    // Extract path segments from catch-all route
    const pathSegments = resolvedParams.path || [];
    const apiPath = pathSegments.join('/');
    
    // Special handling for health check endpoint
    if (apiPath === 'health') {
      return NextResponse.json({
        status: 'ok',
        message: 'API proxy is running',
        timestamp: new Date().toISOString(),
        backend: BACKEND_URL,
        environment: process.env.NODE_ENV || 'development'
      });
    }
    
    // Extract query parameters from URL
    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();
    
    // Construct full backend URL
    const backendUrl = `${BACKEND_URL}/api/${apiPath}${queryString ? `?${queryString}` : ''}`;
    
    // Log request for debugging (disable in production)
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Proxy] ${request.method} /api/${apiPath} → ${backendUrl}`);
    }
    
    // Parse request body for POST/PUT/PATCH requests
    let body = null;
    if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
      try {
        const text = await request.text();
        body = text ? text : null;
      } catch (e) {
        console.warn('[API Proxy] Failed to read request body:', e.message);
      }
    }
    
    // Extract and forward relevant headers
    const headers = {
      'Content-Type': 'application/json',
    };
    
    // Forward authorization header if present
    const authHeader = request.headers.get('authorization');
    if (authHeader) {
      headers['Authorization'] = authHeader;
    }
    
    // Forward other relevant headers
    const userAgent = request.headers.get('user-agent');
    if (userAgent) {
      headers['User-Agent'] = userAgent;
    }
    
    // Make request to backend
    const response = await fetch(backendUrl, {
      method: request.method,
      headers: headers,
      body: body,
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(30000), // 30 second timeout
    });
    
    // Handle 204 No Content responses
    if (response.status === 204) {
      return new NextResponse(null, { status: 204 });
    }
    
    // Parse response body
    let data;
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      try {
        data = await response.json();
      } catch (e) {
        console.warn('[API Proxy] Failed to parse JSON response:', e.message);
        data = { error: 'Invalid JSON response from backend' };
      }
    } else {
      // Handle non-JSON responses
      const text = await response.text();
      data = { message: text };
    }
    
    // Return response with original status code
    return NextResponse.json(data, { 
      status: response.status,
      headers: {
        'X-Proxy-Backend': BACKEND_URL,
      }
    });
    
  } catch (error) {
    console.error('[API Proxy] Error:', error);
    
    // Handle specific error types
    if (error.name === 'AbortError') {
      return NextResponse.json(
        { 
          error: 'Request timeout',
          details: 'Backend request took too long to respond'
        },
        { status: 504 }
      );
    }
    
    if (error.message.includes('fetch') || error.cause?.code === 'ECONNREFUSED') {
      return NextResponse.json(
        { 
          error: 'Backend connection failed',
          details: `Cannot connect to backend at ${BACKEND_URL}. Make sure the backend server is running.`,
          backend: BACKEND_URL
        },
        { status: 503 }
      );
    }
    
    // Generic error response
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

// Export handlers for all HTTP methods
export async function GET(request, context) {
  return handleRequest(request, context);
}

export async function POST(request, context) {
  return handleRequest(request, context);
}

export async function PUT(request, context) {
  return handleRequest(request, context);
}

export async function DELETE(request, context) {
  return handleRequest(request, context);
}

export async function PATCH(request, context) {
  return handleRequest(request, context);
}
