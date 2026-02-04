# Database Design Plan: Quora-like API

## 🎯 Database Overview

### Database Choice: PostgreSQL
- **Version:** PostgreSQL 18
- **Management Tool:** pgAdmin4
- **Connection:** Node.js with `pg` library
- **Features:** ACID compliance, JSON support, full-text search

### Database Name
```
quora_api
```

## 📋 Entity Relationship Design

### Core Entities
1. **Categories** - หมวดหมู่คำถาม
2. **Questions** - คำถาม
3. **Answers** - คำตอบ
4. **Question Votes** - โหวตคำถาม
5. **Answer Votes** - โหวตคำตอบ

### Relationship Overview
```
Categories (1) ←→ (Many) Questions
Questions (1) ←→ (Many) Answers
Questions (1) ←→ (Many) Question Votes
Answers (1) ←→ (Many) Answer Votes
```

## 🗃️ Table Schema Design

### 1. Categories Table
**Purpose:** เก็บข้อมูลหมวดหมู่ของคำถาม

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary Key (Auto-increment)
- `name`: ชื่อหมวดหมู่ (Unique, max 50 chars)
- `created_at`: วันที่สร้าง (Auto-generated)

**Sample Data:**
```sql
INSERT INTO categories (name) VALUES 
('Software'), ('Food'), ('Travel'), ('Science'), ('Technology'), ('Other');
```

### 2. Questions Table
**Purpose:** เก็บข้อมูลคำถาม

```sql
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary Key (Auto-increment)
- `title`: หัวข้อคำถาม (Required, max 255 chars)
- `description`: รายละเอียดคำถาม (Optional)
- `category`: หมวดหมู่ (Required, references categories.name)
- `created_at`: วันที่สร้าง (Auto-generated)
- `updated_at`: วันที่อัพเดท (Auto-generated)

**Indexes:**
```sql
CREATE INDEX idx_questions_title ON questions(title);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_questions_created_at ON questions(created_at);
```

### 3. Answers Table
**Purpose:** เก็บข้อมูลคำตอบ

```sql
CREATE TABLE answers (
    id SERIAL PRIMARY KEY,
    content VARCHAR(300) NOT NULL,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary Key (Auto-increment)
- `content`: เนื้อหาคำตอบ (Required, max 300 chars)
- `question_id`: Foreign Key ไปยัง questions.id
- `created_at`: วันที่สร้าง (Auto-generated)

**Constraints:**
- `ON DELETE CASCADE`: ลบคำตอบทั้งหมดเมื่อคำถามถูกลบ

**Indexes:**
```sql
CREATE INDEX idx_answers_question_id ON answers(question_id);
CREATE INDEX idx_answers_created_at ON answers(created_at);
```

### 4. Question Votes Table
**Purpose:** เก็บข้อมูลโหวตคำถาม

```sql
CREATE TABLE question_votes (
    id SERIAL PRIMARY KEY,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary Key (Auto-increment)
- `question_id`: Foreign Key ไปยัง questions.id
- `vote_value`: ค่าโหวต (1 = เห็นด้วย, -1 = ไม่เห็นด้วย)
- `created_at`: วันที่โหวต (Auto-generated)

**Constraints:**
- `CHECK (vote_value IN (1, -1))`: อนุญาตเฉพาะค่า 1 หรือ -1
- `ON DELETE CASCADE`: ลบโหวตทั้งหมดเมื่อคำถามถูกลบ

**Indexes:**
```sql
CREATE INDEX idx_question_votes_question_id ON question_votes(question_id);
CREATE INDEX idx_question_votes_value ON question_votes(vote_value);
```

### 5. Answer Votes Table
**Purpose:** เก็บข้อมูลโหวตคำตอบ

```sql
CREATE TABLE answer_votes (
    id SERIAL PRIMARY KEY,
    answer_id INTEGER NOT NULL REFERENCES answers(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary Key (Auto-increment)
- `answer_id`: Foreign Key ไปยัง answers.id
- `vote_value`: ค่าโหวต (1 = เห็นด้วย, -1 = ไม่เห็นด้วย)
- `created_at`: วันที่โหวต (Auto-generated)

**Constraints:**
- `CHECK (vote_value IN (1, -1))`: อนุญาตเฉพาะค่า 1 หรือ -1
- `ON DELETE CASCADE`: ลบโหวตทั้งหมดเมื่อคำตอบถูกลบ

**Indexes:**
```sql
CREATE INDEX idx_answer_votes_answer_id ON answer_votes(answer_id);
CREATE INDEX idx_answer_votes_value ON answer_votes(vote_value);
```

## 🔍 Database Relationships

### ER Diagram (ASCII Art)
```
+-------------+       +---------------+       +------------+
|  categories |       |   questions   |       |  answers   |
+-------------+       +---------------+       +------------+
| id (PK)     |<------| id (PK)       |<------| id (PK)    |
| name        |       | title         |       | content    |
| created_at  |       | description   |       | question_id|
+-------------+       | category      |       | created_at |
                     | created_at    |       +------------+
                     | updated_at    |             |
                     +---------------+             |
                           |                       |
                           |                       |
+-------------------+      |                       |
| question_votes    |      |                       |
+-------------------+      |                       |
| id (PK)           |      |                       |
| question_id       |------+                       |
| vote_value        |                              |
| created_at        |      +------------------+     |
+-------------------+      | answer_votes      |     |
                           +------------------+     |
                           | id (PK)          |<----+
                           | answer_id        |
                           | vote_value       |
                           | created_at       |
                           +------------------+
```

### Relationship Rules
1. **One-to-Many**: Category → Questions
2. **One-to-Many**: Question → Answers
3. **One-to-Many**: Question → Question Votes
4. **One-to-Many**: Answer → Answer Votes
5. **Cascade Delete**: ลบข้อมูลที่เกี่ยวข้องเมื่อลบหลัก

## 📊 Database Operations

### CRUD Operations Mapping

#### Questions
- **Create**: INSERT INTO questions
- **Read**: SELECT FROM questions (with JOIN to categories)
- **Update**: UPDATE questions SET
- **Delete**: DELETE FROM questions (cascade to answers and votes)

#### Answers
- **Create**: INSERT INTO answers
- **Read**: SELECT FROM answers WHERE question_id
- **Delete**: DELETE FROM answers WHERE question_id

#### Votes
- **Create**: INSERT INTO question_votes/answer_votes
- **Aggregate**: COUNT/SUM votes for each question/answer

### Search Operations
```sql
-- Search by title
SELECT * FROM questions 
WHERE title ILIKE '%keyword%';

-- Search by category
SELECT * FROM questions 
WHERE category = 'Travel';

-- Combined search
SELECT * FROM questions 
WHERE title ILIKE '%keyword%' 
AND category = 'Travel';
```

### Vote Aggregation
```sql
-- Get vote count for question
SELECT 
    SUM(vote_value) as vote_score,
    COUNT(*) as total_votes
FROM question_votes 
WHERE question_id = ?;

-- Get vote count for answer
SELECT 
    SUM(vote_value) as vote_score,
    COUNT(*) as total_votes
FROM answer_votes 
WHERE answer_id = ?;
```

## 🔒 Data Integrity

### Constraints
1. **Primary Keys**: Auto-increment unique identifiers
2. **Foreign Keys**: Referential integrity with cascade delete
3. **Check Constraints**: Vote values limited to 1 or -1
4. **Unique Constraints**: Category names must be unique
5. **Not Null**: Required fields enforced

### Validation Rules
1. **Title**: Max 255 characters, not null
2. **Content**: Max 300 characters, not null
3. **Category**: Must exist in categories table
4. **Vote Value**: Only 1 or -1 allowed

## 📈 Performance Optimization

### Indexing Strategy
1. **Primary Indexes**: All primary keys
2. **Foreign Key Indexes**: All foreign keys
3. **Search Indexes**: title, category fields
4. **Timestamp Indexes**: created_at fields

### Query Optimization
1. **Prepared Statements**: Use parameterized queries
2. **Connection Pooling**: Reuse database connections
3. **Query Planning**: Use EXPLAIN ANALYZE for complex queries
4. **Pagination**: LIMIT and OFFSET for large datasets

### Data Types Optimization
1. **VARCHAR**: Use appropriate length limits
2. **TIMESTAMP**: Use timezone-aware timestamps
3. **INTEGER**: Use appropriate integer sizes
4. **TEXT**: Use for long text fields only

## 🔄 Migration Strategy

### Initial Setup
```sql
-- Create database
CREATE DATABASE quora_api;

-- Create tables (in order)
CREATE TABLE categories;
CREATE TABLE questions;
CREATE TABLE answers;
CREATE TABLE question_votes;
CREATE TABLE answer_votes;

-- Create indexes
CREATE INDEX idx_questions_title;
CREATE INDEX idx_questions_category;
-- ... other indexes

-- Insert sample data
INSERT INTO categories (name) VALUES 
('Software'), ('Food'), ('Travel'), ('Science'), ('Technology'), ('Other');
```

### Version Control
- Use SQL migration files
- Track schema changes in git
- Document all schema modifications

## 🧪 Testing Strategy

### Unit Testing
- Test each table operation
- Verify constraint enforcement
- Test trigger functionality

### Integration Testing
- Test API-database integration
- Verify cascade delete behavior
- Test complex queries

### Performance Testing
- Load testing with concurrent users
- Query performance benchmarks
- Index effectiveness verification

---

**Design Status:** Complete  
**Last Updated:** 2026-02-04  
**Next Phase:** Development Roadmap
