# Quora-like API Backend

## 📋 Project Overview

Backend Skill Checkpoint - RESTful API สำหรับเว็บไซต์คล้าย Quora สร้างด้วย Express.js และ PostgreSQL สำหรับทดสอบความพร้อมเบื้องต้นก่อน Final Project

## 🎯 วัตถุประสงค์

- ✅ ตรวจสอบความพร้อมด้าน Backend Development
- ✅ ทดสอบความเข้าใจ RESTful API Design
- ✅ ฝึกการทำงานกับ PostgreSQL Database
- ✅ พัฒนา Skill สำหรับ Final Project

## 🛠️ Tech Stack

- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL 18
- **Language:** JavaScript (ES Modules)
- **Tools:** Nodemon, pgAdmin4, Postman

## 📁 Project Structure

```
backend-skill-checkpoint-express-server/
├── app.mjs                    # Main application entry
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
├── database/
│   ├── connection.mjs        # Database connection utility
│   └── schema.sql           # Database schema
├── routes/
│   ├── questions.mjs         # Question routes
│   └── answers.mjs          # Answer routes
├── controllers/
│   ├── questionController.mjs # Question business logic
│   └── answerController.mjs  # Answer business logic
├── middleware/
│   └── errorHandler.mjs      # Error handling middleware
├── docs/                     # Documentation files
│   ├── PROJECT_PLAN.md
│   ├── API_DESIGN_PLAN.md
│   ├── DATABASE_DESIGN_PLAN.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── TESTING_STRATEGY.md
│   ├── ARCHITECTURE_DECISIONS.md
│   ├── CHECKPOINT_ASSIGNMENT.md
│   └── COLLABORATIVE_TESTING.md
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js installed
- PostgreSQL 18 installed
- pgAdmin4 for database management

### Installation

1. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd backend-skill-checkpoint-express-server
   ```

2. **Install Dependencies**
   ```bash
   npm install
   npm install pg dotenv cors
   ```

3. **Database Setup**
   ```sql
   -- Create database in pgAdmin4
   CREATE DATABASE quora_api;
   
   -- Run database/schema.sql to create tables
   -- Tables will be created automatically when you start the server
   ```

4. **Environment Configuration**
   ```bash
   # Create .env file
   DATABASE_URL=postgresql://username:password@localhost:5432/quora_api
   PORT=4000
   ```

5. **Start Server**
   ```bash
   npm start
   ```

6. **Verify Installation**
   ```bash
   curl http://localhost:4000/api/test
   # Expected: "Server API is working 🚀"
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Available Endpoints

#### Questions API
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/questions` | Create new question |
| GET | `/questions` | Get all questions |
| GET | `/questions/:id` | Get question by ID |
| PUT | `/questions/:id` | Update question |
| DELETE | `/questions/:id` | Delete question |
| GET | `/questions/search` | Search questions |

#### Answers API
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/questions/:id/answers` | Create answer |
| GET | `/questions/:id/answers` | Get answers for question |
| DELETE | `/questions/:id/answers` | Delete all answers |

#### Voting API
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/questions/:id/vote` | Vote on question |
| POST | `/answers/:id/vote` | Vote on answer |

### Example Usage

#### Create Question
```bash
curl -X POST http://localhost:4000/api/questions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Is Thailand a good travel destination?",
    "description": "Planning to visit next month.",
    "category": "Travel"
  }'
```

#### Search Questions
```bash
curl "http://localhost:4000/api/questions/search?title=Thailand&category=Travel"
```

#### Vote on Question
```bash
curl -X POST http://localhost:4000/api/questions/1/vote \
  -H "Content-Type: application/json" \
  -d '{"vote": 1}'
```

## 🗄️ Database Schema

### Tables
1. **categories** - หมวดหมู่คำถาม
2. **questions** - คำถาม
3. **answers** - คำตอบ
4. **question_votes** - โหวตคำถาม
5. **answer_votes** - โหวตคำตอบ

### Key Features
- **Cascade Delete:** ลบคำถามจะลบคำตอบและโหวตทั้งหมด
- **Foreign Keys:** ความสัมพันธ์ระหว่างตาราง
- **Constraints:** การตรวจสอบความถูกต้องของข้อมูล
- **Indexes:** การจัดการประสิทธิภาพการค้นหา

## 🧪 Testing

### Manual Testing with Postman

1. **Import Postman Collection**
   - Use the provided test cases in `TESTING_STRATEGY.md`
   - Set base URL: `http://localhost:4000/api`

2. **Test All Endpoints**
   - Follow the test cases in `TESTING_STRATEGY.md`
   - Verify all HTTP status codes
   - Check response formats

3. **Test Error Scenarios**
   - Invalid input data
   - Non-existent resources
   - Database connection issues

### Test Coverage
- ✅ All 11 API endpoints
- ✅ Error handling scenarios
- ✅ Input validation
- ✅ Database operations
- ✅ Integration workflows
- ✅ Postman testing completed
- ✅ All endpoints verified working

## 📖 Documentation

### Planning Documents
- [`PROJECT_PLAN.md`](./PROJECT_PLAN.md) - แผนโปรเจครวม
- [`API_DESIGN_PLAN.md`](./API_DESIGN_PLAN.md) - แผนการออกแบบ API
- [`DATABASE_DESIGN_PLAN.md`](./DATABASE_DESIGN_PLAN.md) - แผนการออกแบบฐานข้อมูล
- [`DEVELOPMENT_ROADMAP.md`](./DEVELOPMENT_ROADMAP.md) - แผนการพัฒนา

### Technical Documentation
- [`API_DOCUMENTATION.md`](./API_DOCUMENTATION.md) - API Documentation ละเอียด
- [`DATABASE_SCHEMA.md`](./DATABASE_SCHEMA.md) - โครงสร้างฐานข้อมูล
- [`ARCHITECTURE_DECISIONS.md`](./ARCHITECTURE_DECISIONS.md) - บันทึกการตัดสินใจทางเทคนิค
- [`TESTING_STRATEGY.md`](./TESTING_STRATEGY.md) - แผนการทดสอบ

### Assignment Documentation
- [`CHECKPOINT_ASSIGNMENT.md`](./CHECKPOINT_ASSIGNMENT.md) - เอกสารการส่งงาน
- [`COLLABORATIVE_TESTING.md`](./COLLABORATIVE_TESTING.md) - บันทึกการทดสอบร่วมกัน

## 🎯 Features Implemented

### Core Features (Required)
- ✅ **Question Management** - CRUD operations for questions
- ✅ **Answer Management** - Create and view answers
- ✅ **Search Functionality** - Search by title and category
- ✅ **Voting System** - Upvote/downvote for questions and answers
- ✅ **Error Handling** - Comprehensive error handling
- ✅ **Input Validation** - Data validation and constraints

### Quality Features (Exceeds Requirements)
- ✅ **Comprehensive Documentation** - 9 detailed documentation files
- ✅ **Professional Code Organization** - Modular structure
- ✅ **Database Design** - Normalized schema with relationships
- ✅ **Testing Strategy** - Complete test plan with 35+ test cases
- ✅ **Architecture Decisions** - Well-documented technical choices

## 📊 Project Metrics

### Code Statistics
- **API Endpoints:** 11 endpoints
- **Database Tables:** 5 tables
- **Documentation Files:** 11 files
- **Test Cases:** 35+ test cases
- **Error Scenarios:** Complete coverage
- **Commits:** 11 commits with detailed history
- **Testing Status:** ✅ All endpoints verified

### Performance
- **Response Time:** < 500ms target
- **Database:** Optimized queries with indexes
- **Memory:** Efficient connection pooling
- **Scalability:** Modular architecture

## 🔧 Configuration

### Environment Variables
```bash
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/quora_api

# Server Configuration
PORT=4000
NODE_ENV=development
```

### Database Setup
```sql
-- Create database
CREATE DATABASE quora_api;

-- Create tables (run schema.sql)
-- Tables will be created automatically on first run
```

## 🚀 Deployment (Optional)

### Vercel Deployment
1. **Prepare for Deployment**
   ```bash
   # Create vercel.json
   # Update environment variables
   # Optimize for serverless
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

### Production Considerations
- Database connection string
- Environment variables
- Error logging
- Performance monitoring

## 🤝 Contributing

### Development Workflow
1. Create feature branch
2. Implement changes
3. Test thoroughly
4. Update documentation
5. Commit with proper messages

### Code Style
- Use ES Modules (.mjs)
- Follow Express.js conventions
- Implement proper error handling
- Write clear comments

## 📝 Learning Outcomes

### Technical Skills
- RESTful API design and implementation
- PostgreSQL database integration
- Express.js middleware and routing
- Error handling and validation
- API documentation and testing

### Soft Skills
- Project planning and documentation
- Architecture decision making
- Testing strategy development
- Code organization and maintenance

## 🎓 Next Steps

### For Final Project Preparation
- Add user authentication
- Implement authorization
- Add real-time features
- Deploy to production

### Portfolio Enhancement
- Add automated testing
- Implement caching
- Add monitoring
- Create frontend integration

## 📞 Support

### Resources
- [Express.js Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Postman API Testing](https://www.postman.com/)

### Troubleshooting
- Check database connection in `.env`
- Verify PostgreSQL is running
- Check port availability
- Review error logs

---

## 📄 License

This project is created for educational purposes as part of the Backend Skill Checkpoint.

---

**Project Status:** ✅ Complete & Tested  
**Last Updated:** 2026-02-05  
**Version:** 1.0.0  
**Author:** Backend Skill Checkpoint Project  
**Testing:** ✅ All 11 endpoints verified with Postman  
**Documentation:** ✅ 11 comprehensive documentation files
