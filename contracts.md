# ZEUS STORE - Backend Integration Contracts

## Overview
This document outlines the API contracts, data models, and integration plan for transitioning ZEUS STORE from mock data to a fully functional backend.

---

## 1. MOCKED DATA TO REPLACE

### Current Mock Data (in `/app/frontend/src/mock.js`):
- **products**: Array of 8 product objects
- **filters**: Fit categories (Oversized, Regular, Slim)
- **sortOptions**: Price and featured sorting
- **chatbotResponses**: Basic trigger-response pairs
- **membershipTiers**: ZEUS Elite membership info

### What Will Change:
- Products → Fetched from MongoDB via REST API
- Chatbot → AI-powered responses using OpenAI (Emergent LLM key)
- Filters & Sort → Handled by backend query parameters
- Membership → Stored in user/session data

---

## 2. DATA MODELS (MongoDB Collections)

### 2.1 Products Collection
```javascript
{
  _id: ObjectId,
  name: String,           // e.g., "NEON THUNDER HOODIE"
  category: String,       // "Oversized" | "Regular" | "Slim"
  price: Number,          // In rupees
  image: String,          // URL
  description: String,
  featured: Boolean,      // For featured products
  stock: Number,
  created_at: DateTime,
  updated_at: DateTime
}
```

### 2.2 Chat History Collection
```javascript
{
  _id: ObjectId,
  session_id: String,     // Unique session identifier
  role: String,           // "user" | "assistant"
  message: String,
  timestamp: DateTime
}
```

### 2.3 Users Collection (future)
```javascript
{
  _id: ObjectId,
  email: String,
  name: String,
  membership: String,     // "elite" | "standard"
  created_at: DateTime
}
```

---

## 3. API ENDPOINTS

### 3.1 Products API

#### GET `/api/products`
**Description**: Retrieve all products with optional filtering and sorting

**Query Parameters**:
- `search` (optional): Search term for name/description
- `category` (optional): Filter by category ("Oversized", "Regular", "Slim")
- `sort` (optional): "price-low" | "price-high" | "featured"
- `featured` (optional): Boolean to filter featured products

**Response**:
```json
{
  "products": [
    {
      "id": "string",
      "name": "string",
      "category": "string",
      "price": number,
      "image": "string",
      "description": "string",
      "featured": boolean,
      "stock": number
    }
  ],
  "count": number
}
```

#### GET `/api/products/:id`
**Description**: Get single product details

**Response**:
```json
{
  "id": "string",
  "name": "string",
  "category": "string",
  "price": number,
  "image": "string",
  "description": "string",
  "featured": boolean,
  "stock": number
}
```

#### POST `/api/products` (Admin)
**Description**: Create new product

**Request Body**:
```json
{
  "name": "string",
  "category": "string",
  "price": number,
  "image": "string",
  "description": "string",
  "featured": boolean,
  "stock": number
}
```

---

### 3.2 AI Chatbot API

#### POST `/api/chat`
**Description**: Send message to AI chatbot and get response

**Request Body**:
```json
{
  "message": "string",
  "session_id": "string"
}
```

**Response**:
```json
{
  "response": "string",
  "session_id": "string"
}
```

**AI Integration**:
- Use **OpenAI GPT-4o-mini** via Emergent LLM key
- System prompt: "You are ZEUS Bot, a helpful AI assistant for ZEUS STORE, a premium men's streetwear brand. Help customers with product questions, sizing, shipping, and recommendations. Keep responses concise and energetic."
- Store chat history in MongoDB for context

---

### 3.3 Recommendations API

#### GET `/api/recommendations`
**Description**: Get AI-powered product recommendations

**Query Parameters**:
- `product_id` (optional): Get recommendations based on a product
- `category` (optional): Filter recommendations by category
- `limit` (optional): Number of recommendations (default: 4)

**Response**:
```json
{
  "recommendations": [
    {
      "id": "string",
      "name": "string",
      "price": number,
      "image": "string",
      "reason": "string"
    }
  ]
}
```

**Logic**:
- If `product_id` provided: Return products from same category + similar price range
- Else: Return featured or popular products

---

## 4. BACKEND IMPLEMENTATION PLAN

### Phase 1: Database Setup
1. Create MongoDB models for Products and ChatHistory
2. Seed database with initial 8 products from mock.js
3. Add indexes for search and filtering

### Phase 2: Product APIs
1. Implement GET `/api/products` with search, filter, sort
2. Implement GET `/api/products/:id`
3. Implement POST `/api/products` (admin route)

### Phase 3: AI Chatbot
1. Install `emergentintegrations` library
2. Configure Emergent LLM key in `.env`
3. Implement POST `/api/chat` with OpenAI integration
4. Store/retrieve chat history from MongoDB

### Phase 4: Recommendations
1. Implement GET `/api/recommendations`
2. Add basic recommendation logic (same category + price range)

---

## 5. FRONTEND INTEGRATION PLAN

### Files to Update:

#### `/app/frontend/src/pages/Home.jsx`
- Replace `products` import from mock.js
- Add `useEffect` to fetch products from `GET /api/products?featured=true`
- Update state management for products

#### `/app/frontend/src/pages/Catalog.jsx`
- Replace all mock data imports
- Add API calls:
  - `GET /api/products` with search/filter/sort params
  - `POST /api/chat` for chatbot interaction
- Update `filteredProducts` to use API response
- Update chatbot to use real AI responses

#### New: `/app/frontend/src/services/api.js`
Create centralized API service:
```javascript
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const getProducts = async (params) => {
  // GET /api/products
};

export const sendChatMessage = async (message, sessionId) => {
  // POST /api/chat
};

export const getRecommendations = async (params) => {
  // GET /api/recommendations
};
```

---

## 6. ENVIRONMENT VARIABLES

### Backend (`.env`):
```
EMERGENT_LLM_KEY=sk-emergent-4C28dF17a99417e137
MONGO_URL=<existing>
DB_NAME=<existing>
```

---

## 7. TESTING CHECKLIST

- [ ] Products API returns all products
- [ ] Search filters products correctly
- [ ] Category filter works (Oversized, Regular, Slim)
- [ ] Sort by price works (low-to-high, high-to-low)
- [ ] Chatbot returns AI responses
- [ ] Chat history persists across messages
- [ ] Frontend displays products from backend
- [ ] Frontend search integrates with API
- [ ] Chatbot UI uses real AI responses
- [ ] No console errors

---

## 8. SUCCESS CRITERIA

✅ All 8 products load from MongoDB
✅ Search, filter, and sort work via backend
✅ AI chatbot provides contextual responses
✅ Chat history maintains conversation context
✅ Frontend fully integrated (no mock data used)
✅ Smooth transition - no UI breaks
