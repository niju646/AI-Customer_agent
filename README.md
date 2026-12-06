# AI Customer Support Agent 🤖

An AI-powered customer support system built with **Node.js, Express.js, Google Gemini AI, and Qdrant Vector Database**.

The application allows businesses to upload PDF documents containing company information, policies, FAQs, and product details. Customers can ask questions in natural language, and the AI assistant retrieves relevant information from the uploaded documents to generate accurate, context-aware responses.

## ✨ Features

- **PDF Document Upload:** Upload company knowledge documents in PDF format.
- **Text Extraction:** Extract text from uploaded PDF files.
- **Text Chunking:** Split large documents into smaller chunks for efficient retrieval.
- **Vector Embeddings:** Generate embeddings using Google's Gemini embedding model.
- **Vector Storage:** Store document embeddings in Qdrant Cloud.
- **AI-Powered Chat:** Generate answers using Google Gemini.
- **Semantic Search:** Retrieve relevant document chunks based on customer questions.
- **Similarity Filtering:** Filter irrelevant search results using a similarity threshold.
- **Document Management:** List, retrieve, and delete uploaded documents.
- **Error Handling:** Handle API errors and temporary Gemini service failures with retries.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API |
| Google Gemini AI | AI-generated responses |
| Gemini Embeddings | Text vector generation |
| Qdrant Cloud | Vector database |
| Multer | PDF file uploads |
| pdf-parse | PDF text extraction |
| dotenv | Environment configuration |

## 🏗️ Project Architecture

The project follows a Retrieval-Augmented Generation (RAG) architecture.

### Document Upload Flow

1. User uploads a PDF document.
2. Multer receives the PDF file.
3. PDF text is extracted.
4. Extracted text is divided into smaller chunks.
5. Gemini generates vector embeddings for each chunk.
6. Embeddings and document metadata are stored in Qdrant.

### Customer Chat Flow

1. Customer submits a question.
2. Gemini generates an embedding for the question.
3. Qdrant performs semantic similarity search.
4. Relevant document chunks are retrieved.
5. Low-relevance results are filtered out.
6. Retrieved information is passed to Gemini as context.
7. Gemini generates a response based on the available company information.
8. The API returns the answer and its sources.

## 📂 Project Structure

```text
custmer-agent/
│
├── src/
│   ├── config/
│   │   ├── gemini.js
│   │   └── qdrant.js
│   │
│   ├── controller/
│   │   ├── chat.controller.js
│   │   ├── document.controller.js
│   │   └── document-management.controller.js
│   │
│   ├── routes/
│   │   ├── chat.routes.js
│   │   └── document.routes.js
│   │
│   ├── services/
│   │   ├── chat.service.js
│   │   ├── document.service.js
│   │   ├── document-management.service.js
│   │   └── embedding.service.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the project directory

```bash
cd custmer-agent
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000

GEMINI_API_KEY=your_gemini_api_key
GEMINI_CHAT_MODEL=your_gemini_chat_model

QDRANT_URL=your_qdrant_cluster_url
QDRANT_API_KEY=your_qdrant_api_key

MIN_SIMILARITY_SCORE=0.45
```

**Get your API credentials:**

- Google Gemini API: https://aistudio.google.com/
- Qdrant Cloud: https://cloud.qdrant.io/

Keep your API keys private. Never upload your `.env` file to GitHub.

### 5. Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server runs at:

```text
http://localhost:5000
```

## 🔌 API Endpoints

Base URL:

```text
http://localhost:5000
```

### Document APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/documents/upload` | Upload a PDF document |
| GET | `/api/documents` | Retrieve all documents |
| GET | `/api/documents/:id` | Retrieve a document by ID |
| DELETE | `/api/documents/:id` | Delete a document and its chunks |

### Upload PDF

**POST** `/api/documents/upload`

Use `multipart/form-data`.

Form-data:

| Key | Type | Value |
|---|---|---|
| pdf | File | Select a PDF file |

Example response:

```json
{
  "success": true,
  "data": {
    "documentId": "your-document-id",
    "fileName": "company-policy.pdf",
    "totalChunks": 4
  }
}
```

### Get All Documents

**GET** `/api/documents`

Returns all uploaded documents and their metadata.

### Get Document by ID

**GET** `/api/documents/:id`

Returns document information and its extracted text chunks.

### Delete Document

**DELETE** `/api/documents/:id`

Deletes the selected document and all associated vectors from Qdrant.

### Chat API

**POST** `/api/chat`

Request body:

```json
{
  "question": "What is the return policy?"
}
```

Example response:

```json
{
  "success": true,
  "data": {
    "answer": "Customers can return eligible products according to the company return policy.",
    "sources": [
      {
        "fileName": "company-policy.pdf",
        "chunkIndex": 0,
        "score": 0.82
      }
    ]
  }
}
```

*The response above is an illustrative example.*

## 🧠 Understanding RAG

RAG stands for **Retrieval-Augmented Generation**.

Instead of relying only on the AI model's existing knowledge, this application retrieves relevant information from company documents before generating an answer.

This helps the assistant provide responses grounded in the business's own knowledge base and reduces unsupported answers.

## 🔐 Security Considerations

- Store API keys in environment variables.
- Keep `.env` out of version control.
- Validate uploaded file types and sizes.
- Validate customer questions before processing.
- Avoid exposing internal server errors to API clients.
- Add authentication and authorization before exposing document management endpoints publicly.

## 🚀 Future Improvements

- User authentication and authorization.
- MySQL integration with Prisma ORM.
- Conversation history management.
- Customer support ticket management.
- Improved document processing and retrieval.
- Support for additional document formats.
- Flutter-based customer support interface.
- Admin dashboard for managing knowledge documents.



---

⭐ If you find this project interesting, consider giving the repository a star!