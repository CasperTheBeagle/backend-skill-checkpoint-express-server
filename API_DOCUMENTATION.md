# API Documentation: Quora-like Backend API

## 📋 API Overview

### Base URL
```
http://localhost:4000/api
```

### Content-Type
```
application/json
```

### Response Format
All responses follow this format:

**Success Response:**
```json
{
  "message": "Success message",  // For POST/PUT/DELETE
  "data": [...]                  // For GET requests
}
```

**Error Response:**
```json
{
  "message": "Error description"
}
```

---

## 🔍 Questions API

### 1. Create Question
**Endpoint:** `POST /api/questions`

**Description:** สร้างคำถามใหม่ในระบบ

**Request Body:**
```json
{
  "title": "Is Thailand a good travel destination?",
  "description": "I'm planning to visit Thailand next month and want to know if it's worth it.",
  "category": "Travel"
}
```

**Request Validation:**
- `title`: Required, string, max 255 characters
- `description`: Optional, string
- `category`: Required, string (must exist in categories table)

**Success Response:** `201 Created`
```json
{
  "message": "Question created successfully."
}
```

**Error Responses:**
- `400 Bad Request`: Invalid request data
  ```json
  {
    "message": "Invalid request data."
  }
  ```
- `500 Internal Server Error`: Unable to create question
  ```json
  {
    "message": "Unable to create question."
  }
  ```

---

### 2. Get All Questions
**Endpoint:** `GET /api/questions`

**Description:** ดูคำถามทั้งหมดในระบบ

**Success Response:** `200 OK`
```json
{
  "data": [
    {
      "id": 1,
      "title": "Is Thailand a good travel destination?",
      "description": "I'm planning to visit Thailand next month...",
      "category": "Travel",
      "created_at": "2026-02-04T09:32:00.000Z",
      "updated_at": "2026-02-04T09:32:00.000Z"
    },
    {
      "id": 2,
      "title": "What's the best programming language for beginners?",
      "description": "I want to start learning programming...",
      "category": "Software",
      "created_at": "2026-02-04T10:15:00.000Z",
      "updated_at": "2026-02-04T10:15:00.000Z"
    }
  ]
}
```

**Error Response:**
- `500 Internal Server Error`: Unable to fetch questions
  ```json
  {
    "message": "Unable to fetch questions."
  }
  ```

---

### 3. Get Question by ID
**Endpoint:** `GET /api/questions/:questionId`

**Description:** ดูคำถามรายการตาม ID

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการดู

**Success Response:** `200 OK`
```json
{
  "data": {
    "id": 1,
    "title": "Is Thailand a good travel destination?",
    "description": "I'm planning to visit Thailand next month and want to know if it's worth it.",
    "category": "Travel",
    "created_at": "2026-02-04T09:32:00.000Z",
    "updated_at": "2026-02-04T09:32:00.000Z"
  }
}
```

**Error Responses:**
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to fetch question
  ```json
  {
    "message": "Unable to fetch question."
  }
  ```

---

### 4. Update Question
**Endpoint:** `PUT /api/questions/:questionId`

**Description:** แก้ไขข้อมูลคำถาม

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการแก้ไข

**Request Body:**
```json
{
  "title": "Is Thailand a good travel destination? (Updated)",
  "description": "I'm planning to visit Thailand next month. Updated description.",
  "category": "Travel"
}
```

**Request Validation:**
- `title`: Optional, string, max 255 characters
- `description`: Optional, string
- `category`: Optional, string (must exist in categories table)

**Success Response:** `200 OK`
```json
{
  "message": "Question updated successfully."
}
```

**Error Responses:**
- `400 Bad Request`: Invalid request data
  ```json
  {
    "message": "Invalid request data."
  }
  ```
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to update question
  ```json
  {
    "message": "Unable to update question."
  }
  ```

---

### 5. Delete Question
**Endpoint:** `DELETE /api/questions/:questionId`

**Description:** ลบคำถาม (และคำตอบทั้งหมดที่เกี่ยวข้อง)

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการลบ

**Success Response:** `200 OK`
```json
{
  "message": "Question post has been deleted successfully."
}
```

**Error Responses:**
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to delete question
  ```json
  {
    "message": "Unable to delete question."
  }
  ```

---

### 6. Search Questions
**Endpoint:** `GET /api/questions/search`

**Description:** ค้นหาคำถามจากหัวข้อหรือหมวดหมู่

**Query Parameters:**
- `title` (optional): String, คำค้นหาในหัวข้อคำถาม
- `category` (optional): String, หมวดหมู่ที่ต้องการค้นหา

**Example Requests:**
```
GET /api/questions/search?title=Thailand
GET /api/questions/search?category=Travel
GET /api/questions/search?title=programming&category=Software
```

**Success Response:** `200 OK`
```json
{
  "data": [
    {
      "id": 1,
      "title": "Is Thailand a good travel destination?",
      "description": "I'm planning to visit Thailand next month...",
      "category": "Travel",
      "created_at": "2026-02-04T09:32:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `400 Bad Request`: Invalid search parameters
  ```json
  {
    "message": "Invalid search parameters."
  }
  ```
- `500 Internal Server Error`: Unable to fetch questions
  ```json
  {
    "message": "Unable to fetch questions."
  }
  ```

---

## 💬 Answers API

### 7. Create Answer
**Endpoint:** `POST /api/questions/:questionId/answers`

**Description:** สร้างคำตอบสำหรับคำถาม

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการตอบ

**Request Body:**
```json
{
  "content": "Yes, Thailand is an amazing travel destination! The food is incredible, the people are friendly, and there are so many beautiful places to visit."
}
```

**Request Validation:**
- `content`: Required, string, max 300 characters

**Success Response:** `201 Created`
```json
{
  "message": "Answer created successfully."
}
```

**Error Responses:**
- `400 Bad Request`: Invalid request data
  ```json
  {
    "message": "Invalid request data."
  }
  ```
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to create answer
  ```json
  {
    "message": "Unable to create answer."
  }
  ```

---

### 8. Get Answers for Question
**Endpoint:** `GET /api/questions/:questionId/answers`

**Description:** ดูคำตอบทั้งหมดของคำถาม

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องดูคำตอบ

**Success Response:** `200 OK`
```json
{
  "data": [
    {
      "id": 1,
      "content": "Yes, Thailand is an amazing travel destination! The food is incredible...",
      "question_id": 1,
      "created_at": "2026-02-04T09:35:00.000Z"
    },
    {
      "id": 2,
      "content": "I visited Thailand last year and it was the best experience of my life...",
      "question_id": 1,
      "created_at": "2026-02-04T09:40:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to fetch answers
  ```json
  {
    "message": "Unable to fetch answers."
  }
  ```

---

### 9. Delete All Answers for Question
**Endpoint:** `DELETE /api/questions/:questionId/answers`

**Description:** ลบคำตอบทั้งหมดของคำถาม

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการลบคำตอบ

**Success Response:** `200 OK`
```json
{
  "message": "All answers deleted successfully."
}
```

**Error Responses:**
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to delete answers
  ```json
  {
    "message": "Unable to delete answers."
  }
  ```

---

## 🗳️ Voting API

### 10. Vote on Question
**Endpoint:** `POST /api/questions/:questionId/vote`

**Description:** โหวตคำถาม (เห็นด้วย +1 หรือไม่เห็นด้วย -1)

**URL Parameters:**
- `questionId`: Integer, ID ของคำถามที่ต้องการโหวต

**Request Body:**
```json
{
  "vote": 1
}
```

**Request Validation:**
- `vote`: Required, integer, must be 1 (เห็นด้วย) หรือ -1 (ไม่เห็นด้วย)

**Success Response:** `200 OK`
```json
{
  "message": "Vote recorded successfully."
}
```

**Error Responses:**
- `400 Bad Request`: Invalid vote value
  ```json
  {
    "message": "Invalid vote value."
  }
  ```
- `404 Not Found`: Question not found
  ```json
  {
    "message": "Question not found."
  }
  ```
- `500 Internal Server Error`: Unable to record vote
  ```json
  {
    "message": "Unable to record vote."
  }
  ```

---

### 11. Vote on Answer
**Endpoint:** `POST /api/answers/:answerId/vote`

**Description:** โหวตคำตอบ (เห็นด้วย +1 หรือไม่เห็นด้วย -1)

**URL Parameters:**
- `answerId`: Integer, ID ของคำตอบที่ต้องการโหวต

**Request Body:**
```json
{
  "vote": -1
}
```

**Request Validation:**
- `vote`: Required, integer, must be 1 (เห็นด้วย) หรือ -1 (ไม่เห็นด้วย)

**Success Response:** `200 OK`
```json
{
  "message": "Vote recorded successfully."
}
```

**Error Responses:**
- `400 Bad Request`: Invalid vote value
  ```json
  {
    "message": "Invalid vote value."
  }
  ```
- `404 Not Found`: Answer not found
  ```json
  {
    "message": "Answer not found."
  }
  ```
- `500 Internal Server Error`: Unable to record vote
  ```json
  {
    "message": "Unable to record vote."
  }
  ```

---

## 📊 HTTP Status Codes Reference

| Status Code | Meaning | Usage in API |
|-------------|---------|--------------|
| `200 OK` | Request successful | GET, PUT, DELETE operations |
| `201 Created` | Resource created | POST operations |
| `400 Bad Request` | Invalid request | Invalid input data, validation errors |
| `404 Not Found` | Resource not found | Question/Answer not found |
| `500 Internal Server Error` | Server error | Database errors, server issues |

---

## 🧪 Testing Examples

### Postman Collection Examples

#### Create Question
```http
POST http://localhost:4000/api/questions
Content-Type: application/json

{
  "title": "What's the best way to learn Node.js?",
  "description": "I'm a beginner and want to know the best learning path.",
  "category": "Software"
}
```

#### Search Questions
```http
GET http://localhost:4000/api/questions/search?title=Node.js&category=Software
```

#### Vote on Question
```http
POST http://localhost:4000/api/questions/1/vote
Content-Type: application/json

{
  "vote": 1
}
```

#### Create Answer
```http
POST http://localhost:4000/api/questions/1/answers
Content-Type: application/json

{
  "content": "Start with the official Node.js documentation and practice building small projects."
}
```

---

## 🔒 Error Handling Guide

### Common Error Scenarios

#### 1. Invalid Input Data
```json
{
  "message": "Invalid request data."
}
```
**Causes:** Missing required fields, invalid data types, exceeding character limits

#### 2. Resource Not Found
```json
{
  "message": "Question not found."
}
```
**Causes:** Invalid ID, resource deleted, wrong endpoint

#### 3. Database Errors
```json
{
  "message": "Unable to create question."
}
```
**Causes:** Connection issues, constraint violations, query errors

#### 4. Validation Errors
```json
{
  "message": "Invalid vote value."
}
```
**Causes:** Invalid enum values, wrong data format, constraint violations

---

## 📝 Response Data Models

### Question Model
```json
{
  "id": 1,
  "title": "string",
  "description": "string",
  "category": "string",
  "created_at": "ISO 8601 timestamp",
  "updated_at": "ISO 8601 timestamp"
}
```

### Answer Model
```json
{
  "id": 1,
  "content": "string",
  "question_id": 1,
  "created_at": "ISO 8601 timestamp"
}
```

### Vote Model
```json
{
  "vote": 1  // 1 = upvote, -1 = downvote
}
```

---

## 🚀 Quick Start Guide

### 1. Setup Database
```sql
CREATE DATABASE quora_api;
-- Run schema.sql to create tables
```

### 2. Start Server
```bash
npm start
```

### 3. Test API
```bash
# Test server is running
curl http://localhost:4000/api/test

# Create first question
curl -X POST http://localhost:4000/api/questions \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Question","category":"Software"}'
```

---

**Documentation Version:** 1.0  
**Last Updated:** 2026-02-04  
**API Version:** v1  
**Base URL:** http://localhost:4000/api
