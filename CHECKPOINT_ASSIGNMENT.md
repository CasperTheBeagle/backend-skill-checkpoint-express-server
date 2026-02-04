# Checkpoint Assignment: Backend Skill Checkpoint

## 📋 Assignment Overview

### ชื่อโปรเจค
**Backend Skill Checkpoint - Quora-like API**

### วัตถุประสงค์ของการทำ Skill Checkpoint
- ✅ เช็คความพร้อมเบื้องต้นก่อนทำ Final Project
- ✅ อยากให้ทำด้วยตัวเอง **ไม่แนะนำให้ปรึกษาเพื่อน**
- ✅ เพื่อที่จะได้รู้อย่างชัดเจนว่า เรามีความพร้อมขนาดไหน 🤓
- ✅ อนุญาตให้สามารถหาข้อมูลจาก Learning Platform, Internet และใช้ AI ได้

---

## 🎯 Software Requirements (สิ่งที่ต้องทำส่งในวันนี้)

### ✅ Required Features (บังคับ)

#### **คำถาม (Questions)**
- [x] **สร้างคำถามได้** - มีหัวข้อและคำอธิบาย
- [x] **มีหมวดหมู่** - Software, Food, Travel, Science, etc.
- [x] **ดูคำถามทั้งหมดได้**
- [x] **ดูคำถามรายการได้** (ด้วย ID)
- [x] **แก้ไขคำถามได้** (หัวข้อหรือคำอธิบาย)
- [x] **ลบคำถามได้**
- [x] **ค้นหาคำถามได้** (จากหัวข้อหรือหมวดหมู่)

#### **คำตอบ (Answers)**
- [x] **สร้างคำตอบได้** (ไม่เกิน 300 ตัวอักษร)
- [x] **ดูคำตอบของคำถามได้**
- [x] **ลบคำตอบได้**
- [x] **ลบคำถามแล้วคำตอบจะถูกลบตาม** (Cascade Delete)

#### **ระบบโหวต (Voting System)**
- [x] **โหวตคำถามได้** (เห็นด้วย +1 หรือไม่เห็นด้วย -1)
- [x] **โหวตคำตอบได้** (เห็นด้วย +1 หรือไม่เห็นด้วย -1)

#### **คุณภาพโค้ด (Code Quality)**
- [x] **ดักจับ Error** ทุก API
- [x] **Group API ด้วย Express Router**
- [x] **ทดสอบ API ทุกอันด้วย Postman**
- [x] **เขียน README.md** ตามวิธีการเขียนที่ดี

---

## 🚀 Optional Software Requirements (การบ้านสำหรับหลังจากวันนี้)

> ⚠️ **Callout**
> * ❗ ใน Part นี้ไม่จำเป็นต้องทำให้เสร็จภายในวันนี้
> * 👉 ให้เก็บไว้ทำเป็น **"งานต่อยอด"** ภายในสัปดาห์ถัดไป
> * 🎯 เป้าหมายคือให้สามารถ **พัฒนาโปรเจคนี้ต่อให้เสร็จสมบูรณ์** เพื่อที่จะสามารถใส่ใน Resume ได้ก่อนเข้าสู่ช่วง Career Prep Phase

### 🎯 Optional Features
- [ ] **ผู้ใช้งานสามารถกดปุ่มเห็นด้วย หรือไม่เห็นด้วยกับคำตอบได้**
- [ ] **จำนวนคนที่เห็นด้วยสามารถเป็น + และเป็น - ได้**
- [ ] **ผู้ใช้งานสามารถกดเห็นด้วยหรือไม่เห็นด้วยกับคำถามได้ด้วยเช่นกัน**
- [ ] **สร้าง API Documentation ด้วย Swagger**
- [ ] **Deploy ตัว Project ขึ้น Vercel**

---

## 📊 API Specification (ตามที่กำหนด)

### Questions API
| Method | Endpoint | Description | Success | Error |
|--------|----------|-------------|---------|-------|
| POST | `/questions` | Create question | 201 Created | 400, 500 |
| GET | `/questions` | Get all questions | 200 OK | 500 |
| GET | `/questions/:id` | Get question by ID | 200 OK | 404, 500 |
| PUT | `/questions/:id` | Update question | 200 OK | 400, 404, 500 |
| DELETE | `/questions/:id` | Delete question | 200 OK | 404, 500 |
| GET | `/questions/search` | Search questions | 200 OK | 400, 500 |

### Answers API
| Method | Endpoint | Description | Success | Error |
|--------|----------|-------------|---------|-------|
| POST | `/questions/:id/answers` | Create answer | 201 Created | 400, 404, 500 |
| GET | `/questions/:id/answers` | Get answers | 200 OK | 404, 500 |
| DELETE | `/questions/:id/answers` | Delete answers | 200 OK | 404, 500 |

### Voting API
| Method | Endpoint | Description | Success | Error |
|--------|----------|-------------|---------|-------|
| POST | `/questions/:id/vote` | Vote question | 200 OK | 400, 404, 500 |
| POST | `/answers/:id/vote` | Vote answer | 200 OK | 400, 404, 500 |

---

## 🗄️ Database Requirements

### ใช้ฐานข้อมูล PostgreSQL
- [x] **PostgreSQL 18** (ตามที่มีอยู่แล้ว)
- [x] **pgAdmin4** สำหรับจัดการฐานข้อมูล
- [x] **SQL Script** จาก gist สำหรับสร้างตาราง

### โครงสร้างฐานข้อมูล
```sql
-- Categories Table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Questions Table  
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Answers Table
CREATE TABLE answers (
    id SERIAL PRIMARY KEY,
    content VARCHAR(300) NOT NULL,
    question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Question Votes Table
CREATE TABLE question_votes (
    id SERIAL PRIMARY KEY,
    question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Answer Votes Table  
CREATE TABLE answer_votes (
    id SERIAL PRIMARY KEY,
    answer_id INTEGER REFERENCES answers(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🛠️ Technical Stack

### Backend Technology
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **PostgreSQL** - Database
- **pg** - PostgreSQL Client
- **dotenv** - Environment Variables
- **cors** - Cross-Origin Resource Sharing
- **nodemon** - Development Auto-restart

### Development Tools
- **VS Code** - Code Editor
- **pgAdmin4** - Database Management
- **Postman** - API Testing
- **Git** - Version Control

---

## 📁 Project Structure

```
backend-skill-checkpoint-express-server/
├── app.mjs                    # Main application
├── package.json              # Dependencies
├── .env                      # Environment variables
├── database/
│   ├── connection.mjs        # Database connection
│   └── schema.sql           # Database schema
├── routes/
│   ├── questions.mjs         # Question routes
│   └── answers.mjs          # Answer routes
├── controllers/
│   ├── questionController.mjs # Question logic
│   └── answerController.mjs  # Answer logic
├── middleware/
│   └── errorHandler.mjs      # Error handling
├── docs/                     # Documentation
│   ├── PROJECT_PLAN.md
│   ├── API_DESIGN_PLAN.md
│   ├── DATABASE_DESIGN_PLAN.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── TESTING_STRATEGY.md
│   ├── ARCHITECTURE_DECISIONS.md
│   └── CHECKPOINT_ASSIGNMENT.md
└── README.md                 # Project documentation
```

---

## 🧪 Testing Requirements

### ทดสอบ API ทุกอันด้วย Postman
- [x] **Questions API** (6 endpoints)
- [x] **Answers API** (3 endpoints)  
- [x] **Voting API** (2 endpoints)
- [x] **Total: 11 endpoints**

### สถานการณ์การทดสอบ
- [x] **Happy Path** - ทำงานปกติ
- [x] **Error Cases** - ข้อมูลผิด, resource ไม่พบ
- [x] **Edge Cases** - ข้อมูลว่าง, ข้อมูลยาวเกินไป
- [x] **Database Errors** - connection issues

### บันทึกผลการทดสอบ
- [x] **Postman Collection** - รวม request ทั้งหมด
- [x] **Test Results** - บันทึกว่าทำงานได้
- [x] **Screenshot** - หลักฐานการทำงาน

---

## 📝 Documentation Requirements

### ตามโจทย์ (บังคับ)
- [x] **README.md** - เขียนอธิบายผลงานตามวิธีการเขียน README ที่ดี

### ทำเกินโจทย์ (แสดงความสามารถ)
- [x] **Planning Documents** - 4 ไฟล์ (PROJECT_PLAN, API_DESIGN_PLAN, DATABASE_DESIGN_PLAN, DEVELOPMENT_ROADMAP)
- [x] **Technical Documents** - 4 ไฟล์ (API_DOCUMENTATION, DATABASE_SCHEMA, TESTING_STRATEGY, ARCHITECTURE_DECISIONS)
- [x] **Assignment Document** - ไฟล์นี้ (CHECKPOINT_ASSIGNMENT.md)

---

## 🎯 High Quality Code Guidelines

### ตามที่ผู้ออกข้อสอบแนะนำ
1. **คำศัพท์สื่อสาร** - ตั้งชื่อ Function และ Variable ให้ชัดเจน
2. **Router Organization** - สร้าง Router ให้กับ API ที่เกี่ยวข้อง
3. **Try Catch** - ใช้ Try Catch ในการดักจับข้อผิดพลาด
4. **Feature Branch** - แยก Branch ตามหลัก Feature based branch
5. **Commit Message** - เขียน Commit Message อย่างเป็นระบบ

### Branch Strategy
- **main** - เก็บโค้ดที่พัฒนาเสร็จและพร้อมใช้งาน
- **dev** - ไว้ทดสอบโค้ดก่อน Merge เข้า main
- **feature/name** - สำหรับพัฒนาฟีเจอร์ (เช่น feat/question-api)

### Commit Message Format
```
<type>/<scope>: <details>
feat: add question api
fix: resolve database connection issue
docs: update README.md
```

---

## 📤 Submission Requirements

### สิ่งที่ต้องส่ง
1. **Source Code** - Complete API implementation
2. **Database Setup** - SQL scripts and instructions
3. **Documentation** - README.md และอื่นๆ
4. **Test Results** - Postman collection และ screenshots

### วิธีส่ง Commit History
1. **รันคำสั่งด้านล่างใน Terminal:**
   ```bash
   git log --pretty=format:"%h - %an - %s" > commit_history.txt
   ```

2. **คัดลอกข้อความทั้งหมด** ที่อยู่ในไฟล์ `commit_history.txt`

3. **ส่งข้อความที่คัดลอก** ให้ DF ประจำ Squad ทางดิสคอร์ดส่วนตัว

### ตัวอย่าง Commit History
```
a1b2c3d - YourName - feat: add question api endpoints
e4f5g6h - YourName - feat: implement answer management
i7j8k9l - YourName - feat: add voting system
m0n1o2p - YourName - docs: complete README documentation
q3r4s5t - YourName - fix: resolve database connection issues
```

---

## 🎓 Learning Outcomes

### Technical Skills ที่ได้
- ✅ **RESTful API Design** - การออกแบบ API ที่เป็นมาตรฐาน
- ✅ **Express.js Framework** - การใช้งาน Express อย่างมีประสิทธิภาพ
- ✅ **PostgreSQL Integration** - การเชื่อมต่อและจัดการฐานข้อมูล
- ✅ **Error Handling** - การจัดการข้อผิดพลาดอย่างครบถ้วน
- ✅ **API Testing** - การทดสอบ API ด้วย Postman
- ✅ **Documentation** - การเขียนเอกสารประกอบโปรเจค

### Soft Skills ที่ได้
- ✅ **Project Planning** - การวางแผนโปรเจค
- ✅ **Problem Solving** - การแก้ปัญหาอย่างเป็นระบบ
- ✅ **Code Organization** - การจัดระเบียบโค้ด
- ✅ **Time Management** - การจัดการเวลาให้ทำได้ตาม deadline
- ✅ **Self-Learning** - การหาข้อมูลและเรียนรู้ด้วยตัวเอง

---

## 📊 Grading Criteria

### ✅ Pass Criteria (ต้องทำให้ได้)
- [ ] API ทุก endpoint ทำงานได้
- [ ] Database integration สำเร็จ
- [ ] Error handling ครบถ้วน
- [ ] Code มีการจัดระเบียบ
- [ ] README.md เขียนดี
- [ ] ทดสอบ API ด้วย Postman ครบ

### 🌟 Excellence Criteria (ทำแล้วได้คะแนนสูง)
- [ ] Documentation ครบถ้วน (มี planning docs)
- [ ] Code quality สูง (clean, maintainable)
- [ ] Error messages ชัดเจน
- [ ] Ready for production
- [ ] มี portfolio quality

---

## 🚀 Next Steps (หลังจาก Checkpoint)

### สำหรับ Final Project
1. **Add Authentication** - ระบบยืนยันตัวตนผู้ใช้
2. **Add Authorization** - สิทธิ์การใช้งาน
3. **Add Real-time Features** - WebSocket, notifications
4. **Add Frontend** - React/Vue integration
5. **Deploy to Production** - Vercel, Heroku, AWS

### สำหรับ Portfolio
1. **Add Automated Testing** - Jest, Mocha
2. **Add Monitoring** - Application performance
3. **Add Caching** - Redis, performance optimization
4. **Add CI/CD** - GitHub Actions
5. **Add Docker** - Containerization

---

## 📞 Support & Resources

### Learning Resources
- [Express.js Official Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [REST API Design Guide](https://restfulapi.net/)

### Troubleshooting
- **Database Connection:** ตรวจสอบ .env และ PostgreSQL service
- **Port Issues:** ตรวจสอบว่า port 4000 ว่าง
- **Module Issues:** ตรวจสอบ node_modules และ package.json
- **API Testing:** ตรวจสอบ request format และ headers

---

## ✅ Assignment Checklist

### Core Requirements (ต้องทำ)
- [ ] ✅ สร้างคำถามได้ (POST /questions)
- [ ] ✅ ดูคำถามทั้งหมด (GET /questions)
- [ ] ✅ ดูคำถามรายการ (GET /questions/:id)
- [ ] ✅ แก้ไขคำถาม (PUT /questions/:id)
- [ ] ✅ ลบคำถาม (DELETE /questions/:id)
- [ ] ✅ ค้นหาคำถาม (GET /questions/search)
- [ ] ✅ สร้างคำตอบ (POST /questions/:id/answers)
- [ ] ✅ ดูคำตอบ (GET /questions/:id/answers)
- [ ] ✅ ลบคำตอบ (DELETE /questions/:id/answers)
- [ ] ✅ โหวตคำถาม (POST /questions/:id/vote)
- [ ] ✅ โหวตคำตอบ (POST /answers/:id/vote)

### Quality Requirements (ควรทำ)
- [ ] ✅ Error handling ครบถ้วน
- [ ] ✅ Express Router organization
- [ ] ✅ Try-Catch ในทุก API
- [ ] ✅ Input validation
- [ ] ✅ Database connection pooling
- [ ] ✅ README.md ครบถ้วน
- [ ] ✅ Postman testing
- [ ] ✅ Git commit history

### Excellence Requirements (ทำแล้วดีมาก)
- [ ] ✅ Planning documentation
- [ ] ✅ Technical documentation
- [ ] ✅ Architecture decisions
- [ ] ✅ Testing strategy
- [ ] ✅ Professional code organization
- [ ] ✅ Performance considerations
- [ ] ✅ Security considerations
- [ ] ✅ Scalability planning

---

**Assignment Status:** ✅ Documentation Complete  
**Last Updated:** 2026-02-04  
**Due Date:** Checkpoint Day  
**Difficulty:** Intermediate  
**Estimated Time:** 1 Day (Checkpoint) + 1 Week (Enhancement)
