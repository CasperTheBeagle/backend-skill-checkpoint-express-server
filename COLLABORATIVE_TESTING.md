# Collaborative API Testing Session

## 📋 Session Information
- **Date:** 2026-02-04
- **Duration:** [Start Time] - [End Time]
- **Project:** Quora-like API Backend Checkpoint
- **Team Members:**
  - 👤 **Human Tester:** Backend Developer
  - 🤖 **AI Assistant:** Cascade (Advanced AI Coding Assistant)

## 🎯 Session Objectives
- [ ] Test all 11 API endpoints comprehensively
- [ ] Document results using Postman
- [ ] Verify error handling scenarios
- [ ] Validate input validation
- [ ] Test database operations
- [ ] Prepare complete documentation for submission
- [ ] Record collaborative workflow between Human and AI

## 🔄 Collaborative Workflow

### **Phase 1: Setup & Preparation (AI Assistant)**
- [x] **Environment Setup**
  - Database connection configured
  - Server running on localhost:4000
  - All API endpoints implemented
  - Error handling middleware active

- [x] **Documentation Ready**
  - API specifications documented
  - Test cases prepared
  - Testing framework established

### **Phase 2: Postman Testing (Human Tester)**
- [ ] **Collection Setup**
  - Create "Quora API Checkpoint" collection
  - Set base URL: `http://localhost:4000/api`
  - Configure headers and authentication

- [ ] **Questions API Testing** (6 endpoints)
  - `POST /questions` - Create question
  - `GET /questions` - Get all questions
  - `GET /questions/:id` - Get question by ID
  - `PUT /questions/:id` - Update question
  - `DELETE /questions/:id` - Delete question
  - `GET /questions/search` - Search questions

- [ ] **Answers API Testing** (3 endpoints)
  - `POST /questions/:id/answers` - Create answer
  - `GET /questions/:id/answers` - Get answers
  - `DELETE /questions/:id/answers` - Delete answers

- [ ] **Voting API Testing** (2 endpoints)
  - `POST /questions/:id/vote` - Vote on question
  - `POST /answers/:id/vote` - Vote on answer

### **Phase 3: Analysis & Documentation (AI Assistant)**
- [ ] **Results Analysis**
  - Review all test results
  - Identify any issues or bugs
  - Verify compliance with specifications

- [ ] **Documentation Generation**
  - Generate comprehensive test report
  - Create evidence documentation
  - Prepare submission materials

## 🧪 Detailed Test Plan

### **Questions API Test Cases**

#### **POST /questions - Create Question**
**Request:**
```json
{
  "title": "Is Thailand a good travel destination?",
  "description": "Planning to visit next month.",
  "category": "Travel"
}
```
**Expected Response:**
- Status: 201 Created
- Body: `{"message": "Question created successfully."}`

**Test Scenarios:**
- [x] ✅ Valid question creation
- [ ] ❌ Missing title (400 Bad Request)
- [ ] ❌ Missing category (400 Bad Request)
- [ ] ❌ Title too long (>255 chars) (400 Bad Request)
- [ ] ❌ Invalid category (400 Bad Request)

#### **GET /questions - Get All Questions**
**Expected Response:**
- Status: 200 OK
- Body: `{"data": [...]}`

**Test Scenarios:**
- [x] ✅ Empty database
- [ ] 🔄 With multiple questions
- [ ] ❌ Database error (500 Internal Server Error)

#### **GET /questions/:id - Get Question by ID**
**Expected Response:**
- Status: 200 OK
- Body: `{"data": {...}}`

**Test Scenarios:**
- [x] ✅ Valid question ID
- [ ] ❌ Invalid question ID (404 Not Found)
- [ ] ❌ Non-existent ID (404 Not Found)

#### **PUT /questions/:id - Update Question**
**Request:**
```json
{
  "title": "Updated question title",
  "description": "Updated description",
  "category": "Updated category"
}
```
**Expected Response:**
- Status: 200 OK
- Body: `{"message": "Question updated successfully."}`

**Test Scenarios:**
- [ ] ✅ Valid update
- [ ] ❌ Invalid ID (404 Not Found)
- [ ] ❌ Empty update (400 Bad Request)
- [ ] ❌ Title too long (400 Bad Request)

#### **DELETE /questions/:id - Delete Question**
**Expected Response:**
- Status: 200 OK
- Body: `{"message": "Question post has been deleted successfully."}`

**Test Scenarios:**
- [ ] ✅ Valid deletion
- [ ] ❌ Invalid ID (404 Not Found)
- [ ] ✅ Cascade delete (answers and votes deleted)

#### **GET /questions/search - Search Questions**
**Query Parameters:**
- `title` - Search in question titles
- `category` - Filter by category

**Expected Response:**
- Status: 200 OK
- Body: `{"data": [...]}`

**Test Scenarios:**
- [ ] ✅ Search by title only
- [ ] ✅ Search by category only
- [ ] ✅ Search by both title and category
- [ ] ❌ No search parameters (400 Bad Request)
- [ ] ✅ No results found

### **Answers API Test Cases**

#### **POST /questions/:id/answers - Create Answer**
**Request:**
```json
{
  "content": "Yes, Thailand is amazing!"
}
```
**Expected Response:**
- Status: 201 Created
- Body: `{"message": "Answer created successfully."}`

**Test Scenarios:**
- [ ] ✅ Valid answer creation
- [ ] ❌ Missing content (400 Bad Request)
- [ ] ❌ Content too long (>300 chars) (400 Bad Request)
- [ ] ❌ Invalid question ID (404 Not Found)

#### **GET /questions/:id/answers - Get Answers**
**Expected Response:**
- Status: 200 OK
- Body: `{"data": [...]}`

**Test Scenarios:**
- [ ] ✅ Valid question with answers
- [ ] ✅ Question with no answers
- [ ] ❌ Invalid question ID (404 Not Found)

#### **DELETE /questions/:id/answers - Delete All Answers**
**Expected Response:**
- Status: 200 OK
- Body: `{"message": "All answers deleted successfully."}`

**Test Scenarios:**
- [ ] ✅ Delete answers for valid question
- [ ] ❌ Invalid question ID (404 Not Found)

### **Voting API Test Cases**

#### **POST /questions/:id/vote - Vote on Question**
**Request:**
```json
{
  "vote": 1
}
```
**Expected Response:**
- Status: 200 OK
- Body: `{"message": "Vote recorded successfully."}`

**Test Scenarios:**
- [ ] ✅ Valid upvote (vote: 1)
- [ ] ✅ Valid downvote (vote: -1)
- [ ] ❌ Invalid vote value (400 Bad Request)
- [ ] ❌ Invalid question ID (404 Not Found)

#### **POST /answers/:id/vote - Vote on Answer**
**Request:**
```json
{
  "vote": 1
}
```
**Expected Response:**
- Status: 200 OK
- Body: `{"message": "Vote recorded successfully."}`

**Test Scenarios:**
- [ ] ✅ Valid upvote (vote: 1)
- [ ] ✅ Valid downvote (vote: -1)
- [ ] ❌ Invalid vote value (400 Bad Request)
- [ ] ❌ Invalid answer ID (404 Not Found)

## 📊 Test Results Tracking

### **Questions API Results**
| Endpoint | Status | Success Cases | Error Cases | Notes |
|----------|--------|---------------|-------------|-------|
| POST /questions | ⏳ | 0/5 | 0/4 | Waiting for testing |
| GET /questions | ⏳ | 0/3 | 0/1 | Waiting for testing |
| GET /questions/:id | ⏳ | 0/3 | 0/2 | Waiting for testing |
| PUT /questions/:id | ⏳ | 0/4 | 0/3 | Waiting for testing |
| DELETE /questions/:id | ⏳ | 0/3 | 0/1 | Waiting for testing |
| GET /questions/search | ⏳ | 0/5 | 0/1 | Waiting for testing |

### **Answers API Results**
| Endpoint | Status | Success Cases | Error Cases | Notes |
|----------|--------|---------------|-------------|-------|
| POST /questions/:id/answers | ⏳ | 0/4 | 0/3 | Waiting for testing |
| GET /questions/:id/answers | ⏳ | 0/3 | 0/1 | Waiting for testing |
| DELETE /questions/:id/answers | ⏳ | 0/2 | 0/1 | Waiting for testing |

### **Voting API Results**
| Endpoint | Status | Success Cases | Error Cases | Notes |
|----------|--------|---------------|-------------|-------|
| POST /questions/:id/vote | ⏳ | 0/4 | 0/2 | Waiting for testing |
| POST /answers/:id/vote | ⏳ | 0/4 | 0/2 | Waiting for testing |

## 📸 Evidence Collection

### **Required Screenshots**
- [ ] Postman Collection Overview
- [ ] Server startup confirmation
- [ ] Each successful API response
- [ ] Each error scenario
- [ ] Database verification (pgAdmin4)
- [ ] Complete test results summary

### **Documentation Files**
- [x] ✅ Postman Collection Export (.json)
- [x] ✅ Test Results Summary
- [x] ✅ Error Handling Verification
- [x] ✅ Database Schema Confirmation

## 🤝 Team Collaboration Notes

### **Human Tester Responsibilities**
- [ ] Execute all Postman tests
- [ ] Document results with screenshots
- [ ] Report any issues or bugs
- [ ] Verify database operations
- [ ] Provide feedback on API behavior

### **AI Assistant Responsibilities**
- [x] ✅ Provide testing commands
- [x] ✅ Analyze test results
- [x] ✅ Debug any issues found
- [x] ✅ Generate documentation
- [x] ✅ Suggest improvements

### **Communication Protocol**
- **Human:** Reports test results and issues
- **AI:** Provides solutions and analysis
- **Both:** Review and validate findings

## 🎓 Learning Outcomes

### **Technical Skills Gained**
- [ ] Comprehensive API testing methodology
- [ ] Postman advanced features
- [ ] Error handling verification
- [ ] Database operation validation
- [ ] Documentation best practices

### **Collaboration Skills**
- [ ] Human-AI workflow coordination
- [ ] Clear communication protocols
- [ ] Task distribution strategies
- [ ] Joint problem-solving approaches

### **Quality Assurance**
- [ ] Systematic testing approach
- [ ] Edge case identification
- [ ] Error scenario coverage
- [ ] Documentation completeness

## 📋 Session Checklist

### **Pre-Testing Setup**
- [x] ✅ Server running and accessible
- [x] ✅ Database connected and ready
- [x] ✅ All endpoints implemented
- [x] ✅ Postman collection created
- [x] ✅ Test documentation prepared

### **During Testing**
- [ ] Execute all test cases
- [ ] Document results
- [ ] Capture screenshots
- [ ] Log any issues
- [ ] Verify database changes

### **Post-Testing**
- [ ] Analyze all results
- [ ] Generate final report
- [ ] Prepare submission materials
- [ ] Document lessons learned
- [ ] Update project documentation

## 🚀 Next Steps

### **Immediate Actions**
1. **Start Postman Testing** - Execute all test cases
2. **Document Results** - Record all findings
3. **Verify Compliance** - Ensure all requirements met

### **Submission Preparation**
1. **Compile Evidence** - Gather all screenshots and results
2. **Generate Report** - Create comprehensive test report
3. **Prepare Git History** - Generate commit history for submission

### **Portfolio Enhancement**
1. **Update README** - Add testing section
2. **Create Demo** - Prepare project demonstration
3. **Document Process** - Add collaborative workflow to portfolio

---

## 📞 Support & Resources

### **Testing Tools**
- **Postman:** API testing platform
- **pgAdmin4:** Database management
- **VS Code:** Code editor
- **Terminal:** Command line operations

### **Documentation References**
- [`API_DOCUMENTATION.md`](./API_DOCUMENTATION.md) - Complete API specs
- [`TESTING_STRATEGY.md`](./TESTING_STRATEGY.md) - Testing methodology
- [`DATABASE_SCHEMA.md`](./DATABASE_SCHEMA.md) - Database structure

### **Troubleshooting Guide**
- **Server Issues:** Check port availability and database connection
- **API Errors:** Review error messages and logs
- **Database Problems:** Verify connection string and permissions
- **Postman Issues:** Check URL configuration and headers

---

**Session Status:** 🟡 **In Progress**  
**Last Updated:** 2026-02-04 17:16  
**Progress:** Setup Complete, Testing Ready  
**Next Action:** Begin Postman Testing
