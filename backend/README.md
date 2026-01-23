# AI Native Book - Backend

This directory contains the backend for the AI Native Book chatbot. It is a FastAPI application that provides a `/chat` endpoint to answer questions about the book.

## Setup

1.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

2.  **Set up environment variables:**
    Create a `.env` file in this directory and add the following:
    ```
    OPENAI_API_KEY=your_openai_api_key
    QDRANT_API_KEY=your_qdrant_api_key
    QDRANT_URL=your_qdrant_url
    DATABASE_URL=your_neon_database_url
    ```

## Processing the Book's Content

Before running the application, you need to process the book's content and store it in the Qdrant vector database.

Run the following command from the `backend` directory:
```bash
python process_book.py
```

This will read the `.mdx` files from the `frontend/src/content/chapters` directory, create embeddings for the content, and store them in your Qdrant collection.

## Running the Application

To run the FastAPI application, use the following command from the `backend` directory:
```bash
uvicorn main:app --reload
```

The application will be available at `http://127.0.0.1:8000`.
