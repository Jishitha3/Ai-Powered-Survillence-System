/**
 * Backend Configuration
 * 
 * When running LOCALLY: leave BACKEND_URL as empty string (uses same host)
 * When deployed on Vercel (frontend only): set BACKEND_URL to your backend server URL
 * 
 * Example:
 *   const BACKEND_URL = 'https://your-backend.railway.app';
 *   const BACKEND_URL = 'http://localhost:8000';  // local dev
 */
const BACKEND_URL = '';  // Empty = use same host (local dev). Set to backend URL for production.

const API_BASE = BACKEND_URL || `${window.location.protocol}//${window.location.host}`;
const WS_BASE  = BACKEND_URL
    ? BACKEND_URL.replace(/^http/, 'ws')
    : `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}`;
