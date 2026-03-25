"""
Vercel serverless entry point for the ABNOGUARD FastAPI app.
This file exposes the FastAPI 'app' object for Vercel's Python runtime.
"""
import sys
import os

# Add project root to path so imports work
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
sys.path.insert(0, PROJECT_ROOT)

# Import the FastAPI app from the dashboard backend
from dashboard.backend.main import app  # noqa: F401 - Vercel needs this symbol

# Vercel uses the 'app' symbol automatically
