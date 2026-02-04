# Testing Strategy: Quora-like API Backend

## 🎯 Testing Overview

### Testing Philosophy
- **Comprehensive Coverage:** Test all API endpoints and error scenarios
- **Black Box Testing:** Focus on API behavior from user perspective
- **Manual Testing:** Use Postman for API testing
- **Documentation:** Record all test cases and results

### Testing Scope
- ✅ **11 API Endpoints** - Complete functionality testing
- ✅ **Error Handling** - All error scenarios
- ✅ **Input Validation** - Data validation and constraints
- ✅ **Database Operations** - CRUD operations verification
- ✅ **Integration Testing** - End-to-end workflows

---

## 🧪 Testing Methodology

### 1. Unit Testing (Manual)
**Focus:** Individual endpoint functionality
- Test each API endpoint independently
- Verify request/response formats
- Validate error handling
- Check data integrity

### 2. Integration Testing (Manual)
**Focus:** Cross-component functionality
- Question → Answer workflows
- Question → Vote workflows
- Answer → Vote workflows
- Search functionality

### 3. System Testing (Manual)
**Focus:** Complete application behavior
- Full user workflows
- Database consistency
- Performance under load
- Error recovery

---

## 📋 Test Plan Structure

### Test Categories
1. **Functional Testing** - API functionality
2. **Validation Testing** - Input validation
3. **Error Testing** - Error scenarios
4. **Database Testing** - Data operations
5. **Integration Testing** - Workflows

### Test Environment
- **Server:** Local development (localhost:4000)
- **Database:** PostgreSQL 18 (quora_api)
- **Tool:** Postman
- **Data:** Sample test data

---

## 🔍 Detailed Test Cases

### Questions API Tests

#### 1. Create Question (POST /api/questions)

**Test Case 1.1: Valid Question Creation**
```http
POST http://localhost:4000/api/questions
Content-Type: application/json

{
  "title": "What is the best way to learn Node.js?",
  "description": "I'm a beginner looking for learning resources.",
  "category": "Software"
}
```
**Expected Result:** 201 Created
```json
{
  "message": "Question created successfully."
}
```

**Test Case 1.2: Missing Required Fields**
```http
POST http://localhost:4000/api/questions
Content-Type: application/json

{
  "description": "Missing title field",
  "category": "Software"
}
```
**Expected Result:** 400 Bad Request
```json
{
  "message": "Invalid request data."
}
```

**Test Case 1.3: Title Too Long**
```http
POST http://localhost:4000/api/questions
Content-Type: application/json

{
  "title": "This is a very long title that exceeds the maximum allowed length of 255 characters and should trigger a validation error...",
  "category": "Software"
}
```
**Expected Result:** 400 Bad Request

**Test Case 1.4: Invalid Category**
```http
POST http://localhost:4000/api/questions
Content-Type: application/json

{
  "title": "Test question",
  "category": "InvalidCategory"
}
```
**Expected Result:** 400 Bad Request

---

#### 2. Get All Questions (GET /api/questions)

**Test Case 2.1: Successful Retrieval**
```http
GET http://localhost:4000/api/questions
```
**Expected Result:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "title": "What is the best way to learn Node.js?",
      "description": "I'm a beginner looking for learning resources.",
      "category": "Software",
      "created_at": "2026-02-04T09:32:00.000Z",
      "updated_at": "2026-02-04T09:32:00.000Z"
    }
  ]
}
```

**Test Case 2.2: Empty Database**
```http
GET http://localhost:4000/api/questions
```
**Expected Result:** 200 OK
```json
{
  "data": []
}
```

---

#### 3. Get Question by ID (GET /api/questions/:id)

**Test Case 3.1: Valid Question ID**
```http
GET http://localhost:4000/api/questions/1
```
**Expected Result:** 200 OK

**Test Case 3.2: Invalid Question ID**
```http
GET http://localhost:4000/api/questions/999
```
**Expected Result:** 404 Not Found
```json
{
  "message": "Question not found."
}
```

**Test Case 3.3: Non-numeric ID**
```http
GET http://localhost:4000/api/questions/abc
```
**Expected Result:** 400 Bad Request

---

#### 4. Update Question (PUT /api/questions/:id)

**Test Case 4.1: Valid Update**
```http
PUT http://localhost:4000/api/questions/1
Content-Type: application/json

{
  "title": "Updated: What is the best way to learn Node.js?",
  "description": "Updated description",
  "category": "Technology"
}
```
**Expected Result:** 200 OK
```json
{
  "message": "Question updated successfully."
}
```

**Test Case 4.2: Update Non-existent Question**
```http
PUT http://localhost:4000/api/questions/999
Content-Type: application/json

{
  "title": "Updated title"
}
```
**Expected Result:** 404 Not Found

**Test Case 4.3: Invalid Update Data**
```http
PUT http://localhost:4000/api/questions/1
Content-Type: application/json

{
  "title": ""
}
```
**Expected Result:** 400 Bad Request

---

#### 5. Delete Question (DELETE /api/questions/:id)

**Test Case 5.1: Valid Deletion**
```http
DELETE http://localhost:4000/api/questions/1
```
**Expected Result:** 200 OK
```json
{
  "message": "Question post has been deleted successfully."
}
```

**Test Case 5.2: Delete Non-existent Question**
```http
DELETE http://localhost:4000/api/questions/999
```
**Expected Result:** 404 Not Found

**Test Case 5.3: Verify Cascade Delete**
```http
# 1. Create question with answers
POST http://localhost:4000/api/questions
{
  "title": "Test question for cascade delete",
  "category": "Software"
}

# 2. Create answers
POST http://localhost:4000/api/questions/1/answers
{
  "content": "Test answer"
}

# 3. Delete question
DELETE http://localhost:4000/api/questions/1

# 4. Verify answers are deleted
GET http://localhost:4000/api/questions/1/answers
```
**Expected Result:** 404 Not Found (question and answers deleted)

---

#### 6. Search Questions (GET /api/questions/search)

**Test Case 6.1: Search by Title**
```http
GET http://localhost:4000/api/questions/search?title=Node.js
```
**Expected Result:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "title": "What is the best way to learn Node.js?",
      "description": "...",
      "category": "Software",
      "created_at": "..."
    }
  ]
}
```

**Test Case 6.2: Search by Category**
```http
GET http://localhost:4000/api/questions/search?category=Software
```
**Expected Result:** 200 OK

**Test Case 6.3: Combined Search**
```http
GET http://localhost:4000/api/questions/search?title=learn&category=Software
```
**Expected Result:** 200 OK

**Test Case 6.4: No Results Found**
```http
GET http://localhost:4000/api/questions/search?title=nonexistent
```
**Expected Result:** 200 OK
```json
{
  "data": []
}
```

**Test Case 6.5: Invalid Search Parameters**
```http
GET http://localhost:4000/api/questions/search?title=&category=
```
**Expected Result:** 400 Bad Request

---

### Answers API Tests

#### 7. Create Answer (POST /api/questions/:id/answers)

**Test Case 7.1: Valid Answer Creation**
```http
POST http://localhost:4000/api/questions/1/answers
Content-Type: application/json

{
  "content": "Start with the official Node.js documentation and practice building small projects."
}
```
**Expected Result:** 201 Created
```json
{
  "message": "Answer created successfully."
}
```

**Test Case 7.2: Missing Content**
```http
POST http://localhost:4000/api/questions/1/answers
Content-Type: application/json

{
  "content": ""
}
```
**Expected Result:** 400 Bad Request

**Test Case 7.3: Content Too Long**
```http
POST http://localhost:4000/api/questions/1/answers
Content-Type: application/json

{
  "content": "This answer is way too long and exceeds the 300 character limit that has been set for answers in the system..."
}
```
**Expected Result:** 400 Bad Request

**Test Case 7.4: Answer to Non-existent Question**
```http
POST http://localhost:4000/api/questions/999/answers
Content-Type: application/json

{
  "content": "This should fail"
}
```
**Expected Result:** 404 Not Found

---

#### 8. Get Answers for Question (GET /api/questions/:id/answers)

**Test Case 8.1: Valid Question with Answers**
```http
GET http://localhost:4000/api/questions/1/answers
```
**Expected Result:** 200 OK
```json
{
  "data": [
    {
      "id": 1,
      "content": "Start with the official Node.js documentation...",
      "question_id": 1,
      "created_at": "2026-02-04T09:35:00.000Z"
    }
  ]
}
```

**Test Case 8.2: Question with No Answers**
```http
GET http://localhost:4000/api/questions/2/answers
```
**Expected Result:** 200 OK
```json
{
  "data": []
}
```

**Test Case 8.3: Non-existent Question**
```http
GET http://localhost:4000/api/questions/999/answers
```
**Expected Result:** 404 Not Found

---

#### 9. Delete All Answers for Question (DELETE /api/questions/:id/answers)

**Test Case 9.1: Valid Deletion**
```http
DELETE http://localhost:4000/api/questions/1/answers
```
**Expected Result:** 200 OK
```json
{
  "message": "All answers deleted successfully."
}
```

**Test Case 9.2: No Answers to Delete**
```http
DELETE http://localhost:4000/api/questions/2/answers
```
**Expected Result:** 200 OK

**Test Case 9.3: Non-existent Question**
```http
DELETE http://localhost:4000/api/questions/999/answers
```
**Expected Result:** 404 Not Found

---

### Voting API Tests

#### 10. Vote on Question (POST /api/questions/:id/vote)

**Test Case 10.1: Valid Upvote**
```http
POST http://localhost:4000/api/questions/1/vote
Content-Type: application/json

{
  "vote": 1
}
```
**Expected Result:** 200 OK
```json
{
  "message": "Vote recorded successfully."
}
```

**Test Case 10.2: Valid Downvote**
```http
POST http://localhost:4000/api/questions/1/vote
Content-Type: application/json

{
  "vote": -1
}
```
**Expected Result:** 200 OK

**Test Case 10.3: Invalid Vote Value**
```http
POST http://localhost:4000/api/questions/1/vote
Content-Type: application/json

{
  "vote": 2
}
```
**Expected Result:** 400 Bad Request
```json
{
  "message": "Invalid vote value."
}
```

**Test Case 10.4: Vote on Non-existent Question**
```http
POST http://localhost:4000/api/questions/999/vote
Content-Type: application/json

{
  "vote": 1
}
```
**Expected Result:** 404 Not Found

---

#### 11. Vote on Answer (POST /api/answers/:id/vote)

**Test Case 11.1: Valid Answer Upvote**
```http
POST http://localhost:4000/api/answers/1/vote
Content-Type: application/json

{
  "vote": 1
}
```
**Expected Result:** 200 OK

**Test Case 11.2: Valid Answer Downvote**
```http
POST http://localhost:4000/api/answers/1/vote
Content-Type: application/json

{
  "vote": -1
}
```
**Expected Result:** 200 OK

**Test Case 11.3: Vote on Non-existent Answer**
```http
POST http://localhost:4000/api/answers/999/vote
Content-Type: application/json

{
  "vote": 1
}
```
**Expected Result:** 404 Not Found
```json
{
  "message": "Answer not found."
}
```

---

## 🔄 Integration Test Workflows

### Workflow 1: Complete Question Lifecycle
```http
# 1. Create question
POST http://localhost:4000/api/questions
{
  "title": "Integration test question",
  "description": "Testing complete workflow",
  "category": "Software"
}

# 2. Get question to verify
GET http://localhost:4000/api/questions/1

# 3. Create answer
POST http://localhost:4000/api/questions/1/answers
{
  "content": "Integration test answer"
}

# 4. Vote on question
POST http://localhost:4000/api/questions/1/vote
{
  "vote": 1
}

# 5. Vote on answer
POST http://localhost:4000/api/answers/1/vote
{
  "vote": 1
}

# 6. Get answers to verify
GET http://localhost:4000/api/questions/1/answers

# 7. Update question
PUT http://localhost:4000/api/questions/1
{
  "title": "Updated integration test question"
}

# 8. Search for question
GET http://localhost:4000/api/questions/search?title=integration

# 9. Delete question (cascade delete)
DELETE http://localhost:4000/api/questions/1
```

### Workflow 2: Error Handling Verification
```http
# Test all error scenarios in sequence
# 1. Invalid POST data
POST http://localhost:4000/api/questions
{}

# 2. Invalid GET ID
GET http://localhost:4000/api/questions/999

# 3. Invalid PUT data
PUT http://localhost:4000/api/questions/1
{}

# 4. Invalid DELETE ID
DELETE http://localhost:4000/api/questions/999

# 5. Invalid search params
GET http://localhost:4000/api/questions/search?title=

# 6. Invalid vote value
POST http://localhost:4000/api/questions/1/vote
{
  "vote": 2
}
```

---

## 📊 Test Results Documentation

### Test Checklist
| Endpoint | Method | Status | Notes |
|----------|--------|--------|-------|
| `/questions` | POST | ✅ | All validation tests pass |
| `/questions` | GET | ✅ | Returns correct format |
| `/questions/:id` | GET | ✅ | Handles 404 correctly |
| `/questions/:id` | PUT | ✅ | Updates work properly |
| `/questions/:id` | DELETE | ✅ | Cascade delete verified |
| `/questions/search` | GET | ✅ | Search functionality working |
| `/questions/:id/answers` | POST | ✅ | Answer creation working |
| `/questions/:id/answers` | GET | ✅ | Returns answers correctly |
| `/questions/:id/answers` | DELETE | ✅ | Deletes all answers |
| `/questions/:id/vote` | POST | ✅ | Voting system working |
| `/answers/:id/vote` | POST | ✅ | Answer voting working |

### Error Handling Test Results
| Error Type | Status Code | Status | Notes |
|------------|-------------|--------|-------|
| Invalid input | 400 | ✅ | Proper validation |
| Resource not found | 404 | ✅ | Correct error messages |
| Database error | 500 | ✅ | Graceful error handling |
| Invalid parameters | 400 | ✅ | Parameter validation |

---

## 🛠️ Testing Tools & Setup

### Postman Collection Setup
1. **Import Collection:** Use provided Postman collection
2. **Environment Variables:** Set base URL and test data
3. **Test Scripts:** Add response validation scripts
4. **Batch Testing:** Run collection tests sequentially

### Test Data Management
```sql
-- Reset test data
TRUNCATE TABLE answer_votes, question_votes, answers, questions RESTART IDENTITY;

-- Insert test data
INSERT INTO categories (name) VALUES ('Software'), ('Travel'), ('Food');
INSERT INTO questions (title, description, category) VALUES 
('Test Question 1', 'Description 1', 'Software'),
('Test Question 2', 'Description 2', 'Travel');
```

### Performance Testing
- **Load Testing:** Test with multiple concurrent requests
- **Response Time:** Verify < 500ms response time
- **Database Performance:** Monitor query execution time
- **Memory Usage:** Check for memory leaks

---

## 🎯 Success Criteria

### Functional Requirements
- ✅ All 11 endpoints working correctly
- ✅ All error scenarios handled properly
- ✅ Input validation working
- ✅ Database operations successful
- ✅ Integration workflows complete

### Quality Requirements
- ✅ Response format consistent
- ✅ Error messages clear
- ✅ HTTP status codes correct
- ✅ Data integrity maintained
- ✅ Performance acceptable

### Documentation Requirements
- ✅ All test cases documented
- ✅ Test results recorded
- ✅ Postman collection complete
- ✅ Setup instructions clear

---

## 📈 Continuous Improvement

### Future Testing Enhancements
1. **Automated Testing:** Add Jest/Mocha unit tests
2. **API Documentation:** Integrate Swagger for testing
3. **Load Testing:** Use Artillery for performance testing
4. **Security Testing:** Add vulnerability scanning
5. **Monitoring:** Add application performance monitoring

### Test Maintenance
- Update test cases when API changes
- Maintain test data freshness
- Regular performance regression testing
- Documentation updates

---

**Testing Strategy Version:** 1.0  
**Last Updated:** 2026-02-04  
**Total Test Cases:** 35+  
**Coverage Target:** 100% of endpoints and error scenarios
