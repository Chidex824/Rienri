# GroceryHub FastAPI Backend

This is the FastAPI backend for GroceryHub.

## Getting Started

1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Start the server:
   ```
   uvicorn main:app --reload
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser for the API documentation.

## API Endpoints

- `GET /` - Hello World
- `GET /items/{item_id}` - Get item by ID