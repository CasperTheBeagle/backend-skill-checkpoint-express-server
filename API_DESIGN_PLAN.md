# API Design Plan: Quora-like Backend API

## 🎯 API Design Overview

### Design Philosophy
- **RESTful Principles** - Follow REST conventions
- **Resource-Oriented** - Focus on resources (questions, answers, votes)
- **Consistent Responses** - Standardized response format
- **Proper HTTP Status** - Correct status codes for each scenario

### Base URL
```
http://localhost:4000/api
```

## 📋 API Endpoints Specification

### Questions API

#### 1. Create Question
```
POST /api/questions
```
**Purpose:** สร้างคำถามใหม่  
**Request Body:**
```json
{
  "title": "string (required, max 255)",
  "description": "string (optional)",
  "category": "string (required)"
}
```
**Success Response:** 201 Created
```json
{
  "message": "Question created successfully."
}
```
**Error Responses:**
- 400 Bad Request: Invalid request data
- 500 Internal Server Error: Unable to create question

#### 2. Get All Questions
```
GET /api/questions
```
**Purpose:** ดูคำถามทั้งหมด  
**Success Response:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "title": "Is Thailand a good travel destination?",
      "description": "Planning to visit Thailand...",
      "category": "Travel",
      "created_at": "2026-02-04T09:32:00.000Z",
      "updated_at": "2026-02-04T09:32:00.000Z"
    }
  ]
}
```
**Error Response:** 500 Internal Server Error

#### 3. Get Question by ID
```
GET /api/questions/:questionId
```
**Purpose:** ดูคำถามรายการ  
**Success Response:** 200 OK
```json
{
  "data": {
    "id": 1,
    "title": "Is Thailand a good travel destination?",
    "description": "Planning to visit Thailand...",
    "category": "Travel",
    "created_at": "2026-02-04T09:32:00.000Z",
    "updated_at": "2026-02-04T09:32:00.000Z"
  }
}
```
**Error Responses:**
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to fetch question

#### 4. Update Question
```
PUT /api/questions/:questionId
```
**Purpose:** แก้ไขคำถาม  
**Request Body:**
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "category": "string (optional)"
}
```
**Success Response:** 200 OK
```json
{
  "message": "Question updated successfully."
}
```
**Error Responses:**
- 400 Bad Request: Invalid request data
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to update question

#### 5. Delete Question
```
DELETE /api/questions/:questionId
```
**Purpose:** ลบคำถาม (และคำตอบทั้งหมด)  
**Success Response:** 200 OK
```json
{
  "message": "Question post has been deleted successfully."
}
```
**Error Responses:**
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to delete question

#### 6. Search Questions
```
GET /api/questions/search?title=keyword&category=categoryName
```
**Purpose:** ค้นหาคำถามจากหัวข้อหรือหมวดหมู่  
**Query Parameters:**
- `title` (optional): คำค้นหาในหัวข้อ
- `category` (optional): หมวดหมู่ที่ต้องการค้นหา

**Success Response:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "title": "Is Thailand a good travel destination?",
      "description": "Planning to visit Thailand...",
      "category": "Travel",
      "created_at": "2026-02-04T09:32:00.000Z"
    }
  ]
}
```
**Error Responses:**
- 400 Bad Request: Invalid search parameters
- 500 Internal Server Error: Unable to fetch questions

### Answers API

#### 7. Create Answer
```
POST /api/questions/:questionId/answers
```
**Purpose:** สร้างคำตอบสำหรับคำถาม  
**Request Body:**
```json
{
  "content": "string (required, max 300 characters)"
}
```
**Success Response:** 201 Created
```json
{
  "message": "Answer created successfully."
}
```
**Error Responses:**
- 400 Bad Request: Invalid request data
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to create answer

#### 8. Get Answers for Question
```
GET /api/questions/:questionId/answers
```
**Purpose:** ดูคำตอบทั้งหมดของคำถาม  
**Success Response:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "content": "Yes, Thailand is amazing! The food is great...",
      "question_id": 1,
      "created_at": "2026-02-04T09:35:00.000Z"
    }
  ]
}
```
**Error Responses:**
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to fetch answers

#### 9. Delete All Answers for Question
```
DELETE /api/questions/:questionId/answers
```
**Purpose:** ลบคำตอบทั้งหมดของคำถาม  
**Success Response:** 200 OK
```json
{
  "message": "All answers deleted successfully."
}
```
**Error Responses:**
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to delete answers

### Voting API

#### 10. Vote on Question
```
POST /api/questions/:questionId/vote
```
**Purpose:** โหวตคำถาม (เห็นด้วย +1 หรือไม่เห็นด้วย -1)  
**Request Body:**
```json
{
  "vote": 1  // หรือ -1
}
```
**Success Response:** 200 OK
```json
{
  "message": "Vote recorded successfully."
}
```
**Error Responses:**
- 400 Bad Request: Invalid vote value
- 404 Not Found: Question not found
- 500 Internal Server Error: Unable to record vote

#### 11. Vote on Answer
```
POST /api/answers/:answerId/vote
```
**Purpose:** โหวตคำตอบ  
**Request Body:**
```json
{
  "vote": 1  // หรือ -1
}
```
**Success Response:** 200 OK
```json
{
  "message": "Vote recorded successfully."
}
```
**Error Responses:**
- 400 Bad Request: Invalid vote value
- 404 Not Found: Answer not found
- 500 Internal Server Error: Unable to record vote

## 🏗️ API Architecture

### Request/Response Format

#### Standard Success Response
```json
{
  "message": "Success message",  // สำหรับ POST/PUT/DELETE
  "data": [...]                  // สำหรับ GET requests
}
```

#### Standard Error Response
```json
{
  "message": "Error description"
}
```

### HTTP Status Codes Usage

| Status Code | Usage | API Endpoints |
|-------------|-------|---------------|
| 200 | OK | GET requests, PUT, DELETE |
| 201 | Created | POST requests |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Database/server errors |

### Data Validation Rules

#### Question Validation
- `title`: Required, max 255 characters
- `description`: Optional, text
- `category`: Required, must exist in categories table

#### Answer Validation
- `content`: Required, max 300 characters
- `question_id`: Required, must exist in questions table

#### Vote Validation
- `vote`: Required, must be 1 or -1 only

## 🔒 Security Considerations

### Input Validation
- ✅ Validate all request bodies
- ✅ Sanitize string inputs
- ✅ Check data type constraints
- ✅ Validate parameter formats

### Database Security
- ✅ Use parameterized queries
- ✅ Implement proper error handling
- ✅ Limit database exposure
- ✅ Handle connection pooling

### API Security
- ✅ CORS configuration
- ✅ Request size limits
- ✅ Rate limiting (future enhancement)
- ✅ Input sanitization

## 📊 Performance Considerations

### Database Optimization
- ✅ Use indexes on frequently queried columns
- ✅ Implement connection pooling
- ✅ Optimize SQL queries
- ✅ Consider pagination for large datasets

### Response Optimization
- ✅ Minimize response payload size
- ✅ Use appropriate HTTP caching
- ✅ Implement efficient error handling
- ✅ Consider response compression

## 🧪 Testing Strategy

### API Testing Approach
- ✅ Unit tests for each endpoint
- ✅ Integration tests for workflows
- ✅ Error scenario testing
- ✅ Performance testing

### Test Cases Coverage
- ✅ Happy path scenarios
- ✅ Error scenarios
- ✅ Edge cases
- ✅ Invalid input handling

---

**Design Status:** Complete  
**Last Updated:** 2026-02-04  
**Next Phase:** Database Design
