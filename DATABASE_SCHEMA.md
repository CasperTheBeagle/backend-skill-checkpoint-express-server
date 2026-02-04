# Database Schema Documentation: Quora-like API

## 🗄️ Database Overview

### Database Information
- **Name:** `quora_api`
- **Type:** PostgreSQL 18
- **Management:** pgAdmin4
- **Connection:** Node.js with `pg` library

### Schema Design Principles
- **Normalization:** 3NF (Third Normal Form)
- **Relationships:** Foreign key constraints with cascade delete
- **Data Integrity:** Check constraints and unique constraints
- **Performance:** Strategic indexing for query optimization

---

## 📋 Table Structures

### 1. Categories Table

**Purpose:** เก็บข้อมูลหมวดหมู่ของคำถาม

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Column Details:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-increment unique identifier |
| `name` | VARCHAR(50) | UNIQUE NOT NULL | Category name (Software, Food, Travel, etc.) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Timestamp when category was created |

**Indexes:**
- Primary key index on `id` (automatic)
- Unique index on `name` (automatic)

**Sample Data:**
```sql
INSERT INTO categories (name) VALUES 
('Software'), ('Food'), ('Travel'), ('Science'), ('Technology'), ('Other');
```

---

### 2. Questions Table

**Purpose:** เก็บข้อมูลคำถามที่ผู้ใช้สร้าง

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

**Column Details:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-increment unique identifier |
| `title` | VARCHAR(255) | NOT NULL | Question title (max 255 characters) |
| `description` | TEXT | - | Detailed question description |
| `category` | VARCHAR(50) | NOT NULL | Category reference (matches categories.name) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Question creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Last update timestamp |

**Indexes:**
```sql
CREATE INDEX idx_questions_title ON questions(title);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_questions_created_at ON questions(created_at);
```

**Relationships:**
- Soft reference to `categories.name` (application-level validation)

---

### 3. Answers Table

**Purpose:** เก็บข้อมูลคำตอบสำหรับแต่ละคำถาม

```sql
CREATE TABLE answers (
    id SERIAL PRIMARY KEY,
    content VARCHAR(300) NOT NULL,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Column Details:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-increment unique identifier |
| `content` | VARCHAR(300) | NOT NULL | Answer content (max 300 characters) |
| `question_id` | INTEGER | FOREIGN KEY | Reference to questions.id |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Answer creation timestamp |

**Indexes:**
```sql
CREATE INDEX idx_answers_question_id ON answers(question_id);
CREATE INDEX idx_answers_created_at ON answers(created_at);
```

**Relationships:**
- Many-to-One: `answers.question_id` → `questions.id`
- Cascade delete: Answers deleted when question is deleted

---

### 4. Question Votes Table

**Purpose:** เก็บข้อมูลโหวตสำหรับคำถาม

```sql
CREATE TABLE question_votes (
    id SERIAL PRIMARY KEY,
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Column Details:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-increment unique identifier |
| `question_id` | INTEGER | FOREIGN KEY | Reference to questions.id |
| `vote_value` | INTEGER | CHECK (vote_value IN (1, -1)) | Vote: 1 (upvote) or -1 (downvote) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Vote timestamp |

**Indexes:**
```sql
CREATE INDEX idx_question_votes_question_id ON question_votes(question_id);
CREATE INDEX idx_question_votes_value ON question_votes(vote_value);
```

**Relationships:**
- Many-to-One: `question_votes.question_id` → `questions.id`
- Cascade delete: Votes deleted when question is deleted

---

### 5. Answer Votes Table

**Purpose:** เก็บข้อมูลโหวตสำหรับคำตอบ

```sql
CREATE TABLE answer_votes (
    id SERIAL PRIMARY KEY,
    answer_id INTEGER NOT NULL REFERENCES answers(id) ON DELETE CASCADE,
    vote_value INTEGER NOT NULL CHECK (vote_value IN (1, -1)),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Column Details:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Auto-increment unique identifier |
| `answer_id` | INTEGER | FOREIGN KEY | Reference to answers.id |
| `vote_value` | INTEGER | CHECK (vote_value IN (1, -1)) | Vote: 1 (upvote) or -1 (downvote) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Vote timestamp |

**Indexes:**
```sql
CREATE INDEX idx_answer_votes_answer_id ON answer_votes(answer_id);
CREATE INDEX idx_answer_votes_value ON answer_votes(vote_value);
```

**Relationships:**
- Many-to-One: `answer_votes.answer_id` → `answers.id`
- Cascade delete: Votes deleted when answer is deleted

---

## 🔗 Entity Relationship Diagram

### ASCII ERD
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

### Relationship Summary
| Relationship | Type | Cardinality | Cascade |
|--------------|------|-------------|---------|
| categories → questions | One-to-Many | 1:N | No |
| questions → answers | One-to-Many | 1:N | Yes |
| questions → question_votes | One-to-Many | 1:N | Yes |
| answers → answer_votes | One-to-Many | 1:N | Yes |

---

## 📊 Data Flow & Operations

### Question Lifecycle
```
1. CREATE Question → questions table
2. READ Question → SELECT with JOIN to categories
3. UPDATE Question → UPDATE questions table
4. DELETE Question → DELETE questions (cascade to answers and votes)
5. SEARCH Question → SELECT with WHERE conditions
```

### Answer Lifecycle
```
1. CREATE Answer → answers table (requires valid question_id)
2. READ Answers → SELECT WHERE question_id
3. DELETE Answers → DELETE WHERE question_id
```

### Vote Lifecycle
```
1. CREATE Vote → question_votes or answer_votes table
2. AGGREGATE Votes → SUM(vote_value) GROUP BY question_id/answer_id
3. DELETE Votes → Cascade with parent deletion
```

---

## 🔍 Query Examples

### Basic CRUD Operations

#### Create Question
```sql
INSERT INTO questions (title, description, category)
VALUES ('Is Thailand a good travel destination?', 'Planning to visit...', 'Travel');
```

#### Get All Questions with Categories
```sql
SELECT 
    q.id,
    q.title,
    q.description,
    q.category,
    q.created_at,
    q.updated_at
FROM questions q
ORDER BY q.created_at DESC;
```

#### Get Question by ID
```sql
SELECT 
    id,
    title,
    description,
    category,
    created_at,
    updated_at
FROM questions
WHERE id = $1;
```

#### Update Question
```sql
UPDATE questions 
SET title = $1, description = $2, category = $3, updated_at = CURRENT_TIMESTAMP
WHERE id = $4;
```

#### Delete Question (Cascade)
```sql
DELETE FROM questions WHERE id = $1;
-- Automatically deletes related answers and votes
```

### Search Operations

#### Search by Title
```sql
SELECT 
    id,
    title,
    description,
    category,
    created_at
FROM questions 
WHERE title ILIKE '%' || $1 || '%'
ORDER BY created_at DESC;
```

#### Search by Category
```sql
SELECT 
    id,
    title,
    description,
    category,
    created_at
FROM questions 
WHERE category = $1
ORDER BY created_at DESC;
```

#### Combined Search
```sql
SELECT 
    id,
    title,
    description,
    category,
    created_at
FROM questions 
WHERE title ILIKE '%' || $1 || '%'
AND category = $2
ORDER BY created_at DESC;
```

### Vote Operations

#### Create Vote
```sql
INSERT INTO question_votes (question_id, vote_value)
VALUES ($1, $2);
```

#### Get Vote Count for Question
```sql
SELECT 
    COALESCE(SUM(vote_value), 0) as vote_score,
    COUNT(*) as total_votes
FROM question_votes 
WHERE question_id = $1;
```

#### Get Vote Count for Answer
```sql
SELECT 
    COALESCE(SUM(vote_value), 0) as vote_score,
    COUNT(*) as total_votes
FROM answer_votes 
WHERE answer_id = $1;
```

### Answer Operations

#### Get Answers for Question
```sql
SELECT 
    id,
    content,
    question_id,
    created_at
FROM answers
WHERE question_id = $1
ORDER BY created_at ASC;
```

#### Create Answer
```sql
INSERT INTO answers (content, question_id)
VALUES ($1, $2);
```

---

## 🚀 Performance Optimization

### Index Strategy
| Index | Purpose | Query Type |
|-------|---------|------------|
| `idx_questions_title` | Fast title search | LIKE queries |
| `idx_questions_category` | Fast category filtering | WHERE category |
| `idx_questions_created_at` | Chronological ordering | ORDER BY |
| `idx_answers_question_id` | Fast answer lookup | WHERE question_id |
| `idx_question_votes_question_id` | Fast vote aggregation | GROUP BY |
| `idx_answer_votes_answer_id` | Fast vote aggregation | GROUP BY |

### Query Optimization Tips

#### 1. Use Prepared Statements
```javascript
// Instead of string concatenation
const query = 'SELECT * FROM questions WHERE id = $1';
const values = [questionId];
```

#### 2. Limit Results for Large Datasets
```sql
SELECT * FROM questions 
ORDER BY created_at DESC 
LIMIT 20 OFFSET $1;
```

#### 3. Use Appropriate JOINs
```sql
-- For getting questions with vote counts
SELECT 
    q.*,
    COALESCE(SUM(qv.vote_value), 0) as vote_score
FROM questions q
LEFT JOIN question_votes qv ON q.id = qv.question_id
GROUP BY q.id
ORDER BY q.created_at DESC;
```

---

## 🔒 Data Integrity & Constraints

### Constraint Types
1. **Primary Keys:** Auto-increment unique identifiers
2. **Foreign Keys:** Referential integrity with cascade delete
3. **Unique Constraints:** Category names must be unique
4. **Check Constraints:** Vote values limited to 1 or -1
5. **Not Null:** Required fields enforced

### Validation Rules
| Field | Validation | Purpose |
|-------|------------|---------|
| `questions.title` | NOT NULL, VARCHAR(255) | Required title with length limit |
| `answers.content` | NOT NULL, VARCHAR(300) | Required content with length limit |
| `questions.category` | NOT NULL | Required category |
| `vote_value` | CHECK (1 or -1) | Valid vote values only |
| `categories.name` | UNIQUE | No duplicate categories |

### Cascade Delete Rules
- Delete Question → Delete all Answers and Votes
- Delete Answer → Delete all Answer Votes
- Delete Category → No cascade (questions keep category string)

---

## 📈 Sample Data

### Categories
```sql
INSERT INTO categories (name) VALUES 
('Software'), ('Food'), ('Travel'), ('Science'), ('Technology'), ('Other');
```

### Sample Questions
```sql
INSERT INTO questions (title, description, category) VALUES 
('Is Thailand a good travel destination?', 'Planning to visit next month.', 'Travel'),
('What''s the best programming language for beginners?', 'Want to start coding.', 'Software'),
('How do you make authentic Thai food?', 'Love Thai cuisine!', 'Food');
```

### Sample Answers
```sql
INSERT INTO answers (content, question_id) VALUES 
('Yes, Thailand is amazing! Beautiful beaches and great food.', 1),
('Start with Python - it''s beginner-friendly and versatile.', 2),
('Use authentic ingredients like lemongrass and galangal.', 3);
```

### Sample Votes
```sql
INSERT INTO question_votes (question_id, vote_value) VALUES 
(1, 1), (1, 1), (1, -1),
(2, 1), (2, 1),
(3, 1);

INSERT INTO answer_votes (answer_id, vote_value) VALUES 
(1, 1), (1, 1),
(2, 1), (2, -1),
(3, 1);
```

---

## 🛠️ Setup Instructions

### 1. Create Database
```sql
-- In pgAdmin4 or psql
CREATE DATABASE quora_api;
```

### 2. Execute Schema
```sql
-- Run this script in order
-- 1. Create tables
-- 2. Create indexes
-- 3. Insert sample data
```

### 3. Verify Setup
```sql
-- Check tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check data
SELECT COUNT(*) FROM questions;
SELECT COUNT(*) FROM answers;
SELECT COUNT(*) FROM categories;
```

---

## 🧪 Testing Queries

### Test Database Connection
```sql
SELECT version();
SELECT current_database();
```

### Test Sample Data
```sql
-- Get all questions with categories
SELECT q.*, c.name as category_name 
FROM questions q
LEFT JOIN categories c ON q.category = c.name;

-- Get vote counts
SELECT 
    q.id,
    q.title,
    COALESCE(SUM(qv.vote_value), 0) as vote_score
FROM questions q
LEFT JOIN question_votes qv ON q.id = qv.question_id
GROUP BY q.id, q.title;
```

---

**Schema Version:** 1.0  
**Last Updated:** 2026-02-04  
**Database Version:** PostgreSQL 18  
**Total Tables:** 5  
**Total Indexes:** 8
