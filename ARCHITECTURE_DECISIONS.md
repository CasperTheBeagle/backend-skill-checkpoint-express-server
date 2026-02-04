# Architecture Decisions Record (ADR): Quora-like API Backend

## 📋 ADR Overview

### Purpose
This document records architectural decisions made during the development of the Quora-like API backend. Each decision follows the Architecture Decision Record (ADR) format to provide context, alternatives, and rationale.

### Format
Each ADR includes:
- **Status:** Proposed/Accepted/Deprecated/Superceded
- **Context:** Problem statement and constraints
- **Decision:** The chosen solution
- **Consequences:** Results and implications of the decision
- **Alternatives:** Other considered options

---

## ADR-001: Choose Express.js Framework

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to choose a web framework for building the RESTful API backend. The project requires:
- RESTful API development
- Middleware support
- Easy routing
- Good documentation
- Learning platform compatibility

### Decision
**Choose Express.js** as the web framework for this project.

### Consequences
**Positive:**
- ✅ Minimal and flexible framework
- ✅ Large ecosystem and community support
- ✅ Easy to learn and use
- ✅ Good middleware support
- ✅ Compatible with learning platform requirements
- ✅ Extensive documentation available

**Negative:**
- ❌ Minimal built-in features (need to add middleware)
- ❌ Less opinionated (requires more architectural decisions)
- ❌ Manual error handling setup required

### Alternatives Considered
1. **Fastify** - Higher performance but steeper learning curve
2. **Koa.js** - More modern but smaller ecosystem
3. **Hapi.js** - More configuration-heavy for simple APIs
4. **NestJS** - Overkill for this simple API project

### Rationale
Express.js provides the best balance of simplicity, flexibility, and learning value for this checkpoint project. It's widely used in the industry and aligns with the learning objectives.

---

## ADR-002: Choose PostgreSQL Database

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to select a database system that supports:
- Relational data model
- ACID compliance
- Complex queries (joins, aggregations)
- Structured data storage
- Learning platform requirements (PostgreSQL 18)

### Decision
**Use PostgreSQL 18** as the primary database system.

### Consequences
**Positive:**
- ✅ ACID compliant for data integrity
- ✅ Powerful query capabilities
- ✅ Good JSON support for future enhancements
- ✅ Excellent indexing and performance
- ✅ Mature and stable technology
- ✅ Available on learning environment (PostgreSQL 18)

**Negative:**
- ❌ Requires database setup and maintenance
- ❌ More complex than NoSQL alternatives
- ❌ Requires schema management

### Alternatives Considered
1. **MongoDB** - NoSQL, more flexible but less structured
2. **MySQL** - Similar but fewer advanced features
3. **SQLite** - Simpler but not suitable for production
4. **Redis** - In-memory, not suitable for primary storage

### Rationale
PostgreSQL provides the best combination of reliability, features, and learning value. It's already available in the learning environment and prepares students for enterprise development.

---

## ADR-003: Use ES Modules (.mjs)

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
The existing project uses `.mjs` file extension. Need to decide whether to continue with ES Modules or switch to CommonJS.

### Decision
**Continue using ES Modules (.mjs)** throughout the project.

### Consequences
**Positive:**
- ✅ Modern JavaScript module system
- ✅ Tree shaking support
- ✅ Better static analysis
- ✅ Future-proof technology
- ✅ Consistent with existing project structure

**Negative:**
- ❌ Some older packages may not support ESM
- ❌ Learning curve for developers used to CommonJS
- ❌ Potential compatibility issues with some tools

### Alternatives Considered
1. **CommonJS (.js)** - More traditional but legacy
2. **Mixed approach** - Confusing and inconsistent
3. **TypeScript** - Overkill for this project

### Rationale
ES Modules represent the future of JavaScript development. Since the project already uses `.mjs` files, maintaining consistency is important. This also provides valuable learning experience with modern JavaScript.

---

## ADR-004: Project Folder Structure

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to organize code files for maintainability and scalability. The project will have multiple API endpoints, database operations, and middleware.

### Decision
**Adopt modular folder structure:**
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
└── README.md                 # Project documentation
```

### Consequences
**Positive:**
- ✅ Clear separation of concerns
- ✅ Easy to locate and modify specific functionality
- ✅ Scalable for future enhancements
- ✅ Follows Node.js best practices
- ✅ Easy to test individual components

**Negative:**
- ❌ More files to manage initially
- ❌ Requires more imports/exports
- ❌ Slightly more complex setup

### Alternatives Considered
1. **Flat structure** - All files in root directory (not scalable)
2. **Feature-based structure** - Group by features (overkill for this size)
3. **Layered architecture** - Additional layers (unnecessary complexity)

### Rationale
This modular structure provides the best balance of organization and simplicity for this project size. It follows Node.js conventions and prepares for future growth.

---

## ADR-005: Error Handling Strategy

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to implement consistent error handling across all API endpoints. Requirements include:
- Standardized error response format
- Proper HTTP status codes
- Database error handling
- Input validation errors

### Decision
**Implement centralized error handling with Express middleware:**
- Custom error handler middleware
- Standardized error response format
- Specific error types for different scenarios
- Try-catch blocks in all route handlers

### Consequences
**Positive:**
- ✅ Consistent error responses across all endpoints
- ✅ Centralized error handling logic
- ✅ Easy to maintain and modify
- ✅ Proper HTTP status codes
- ✅ Clear error messages for API consumers

**Negative:**
- ❌ Requires additional middleware setup
- ❌ More boilerplate code initially
- ❌ Need to handle different error types

### Alternatives Considered
1. **Individual error handling** - Inconsistent and repetitive
2. **Third-party error handling libraries** - Overkill for this project
3. **No centralized error handling** - Poor user experience

### Rationale
Centralized error handling provides consistency and maintainability. It's a best practice that ensures all endpoints handle errors uniformly and provide clear feedback to API consumers.

---

## ADR-006: Database Connection Strategy

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to manage database connections efficiently for the PostgreSQL database. Considerations include:
- Connection pooling
- Error handling
- Performance optimization
- Resource management

### Decision
**Use connection pooling with pg library:**
- Create connection pool at application startup
- Reuse connections for all database operations
- Implement proper error handling for connection issues
- Close pool gracefully on application shutdown

### Consequences
**Positive:**
- ✅ Efficient connection management
- ✅ Better performance under load
- ✅ Automatic connection cleanup
- ✅ Built-in error handling
- ✅ Configurable pool settings

**Negative:**
- ❌ More complex setup than single connection
- ❌ Requires pool configuration
- ❌ Need to handle pool lifecycle

### Alternatives Considered
1. **Single connection** - Simple but poor performance
2. **Connection per request** - Inefficient and slow
3. **ORM (Sequelize/Prisma)** - Overkill for this project

### Rationale
Connection pooling provides the best performance and resource management for a database-backed API. It's a standard practice that scales well and handles concurrent requests efficiently.

---

## ADR-007: API Response Format Standardization

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to define consistent API response formats across all endpoints. Requirements include:
- Success response format
- Error response format
- Data structure consistency
- API consumer experience

### Decision
**Standardize response formats:**
```javascript
// Success responses
{
  "message": "Success message",  // For POST/PUT/DELETE
  "data": [...]                  // For GET requests
}

// Error responses
{
  "message": "Error description"
}
```

### Consequences
**Positive:**
- ✅ Consistent API experience
- ✅ Easy client-side handling
- ✅ Clear response structure
- ✅ Simplifies error handling
- ✅ Follows REST conventions

**Negative:**
- ❌ Less flexibility in response formats
- ❌ Requires wrapper objects for all responses
- ❌ May not suit all use cases

### Alternatives Considered
1. **Direct data responses** - Inconsistent formats
2. **REST framework responses** - Overkill for this project
3. **Custom response types per endpoint** - Confusing for consumers

### Rationale
Standardized responses provide a predictable and professional API experience. They make the API easier to use and document, while following common REST API practices.

---

## ADR-008: Input Validation Strategy

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to validate incoming request data to ensure data integrity and security. Requirements include:
- Request body validation
- Parameter validation
- Data type checking
- Length constraints

### Decision
**Implement manual validation in controllers:**
- Validate required fields presence
- Check data types and formats
- Enforce length constraints
- Validate foreign key relationships
- Return appropriate error messages

### Consequences
**Positive:**
- ✅ Full control over validation logic
- ✅ Custom error messages
- ✅ No additional dependencies
- ✅ Clear validation code
- ✅ Easy to understand and maintain

**Negative:**
- ❌ More boilerplate code
- ❌ Manual validation implementation
- ❌ Potential for validation logic duplication

### Alternatives Considered
1. **Joi validation library** - Powerful but adds dependency
2. **Express-validator middleware** - Good but complex for this project
3. **No validation** - Risky and unprofessional

### Rationale
Manual validation provides transparency and learning value while avoiding additional dependencies. It's sufficient for this project's validation needs and helps understand the validation process.

---

## ADR-009: Database Schema Design

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to design database schema that supports:
- Questions and answers
- Voting system
- Categories
- Data integrity
- Performance

### Decision
**Normalized relational schema with 5 tables:**
1. `categories` - Question categories
2. `questions` - Main question data
3. `answers` - Answer data with foreign key to questions
4. `question_votes` - Votes for questions
5. `answer_votes` - Votes for answers

### Consequences
**Positive:**
- ✅ Data integrity through foreign keys
- ✅ Normalized structure reduces redundancy
- ✅ Clear relationships between entities
- ✅ Efficient queries with proper indexing
- ✅ Cascade delete for data consistency

**Negative:**
- ❌ More complex queries with joins
- ❌ Multiple tables to manage
- ❌ Requires careful migration planning

### Alternatives Considered
1. **Denormalized schema** - Simpler but data redundancy
2. **NoSQL document structure** - Flexible but less structured
3. **Single table with JSON** - Complex querying

### Rationale
Normalized relational design provides the best data integrity and query performance for this type of application. It follows database best practices and scales well for future enhancements.

---

## ADR-010: CORS Configuration

**Status:** Accepted  
**Date:** 2026-02-04  

### Context
Need to handle Cross-Origin Resource Sharing for potential frontend integration. Considerations include:
- Development flexibility
- Security implications
- Future frontend integration
- API accessibility

### Decision
**Enable CORS with permissive settings for development:**
- Allow all origins during development
- Allow common HTTP methods
- Allow JSON content type
- Consider production restrictions

### Consequences
**Positive:**
- ✅ Easy frontend integration
- ✅ Development flexibility
- ✅ Simple configuration
- ✅ Supports common use cases

**Negative:**
- ❌ Less secure in production
- ❌ May need tightening for deployment
- ❌ Potential for misuse

### Alternatives Considered
1. **No CORS** - Restricts frontend integration
2. **Strict CORS** - Complicates development
3. **Environment-specific CORS** - Complex configuration

### Rationale
Permissive CORS settings provide development flexibility while allowing easy frontend integration. Security can be tightened for production deployment when needed.

---

## 📊 Decision Summary

### Accepted Decisions
| ADR | Decision | Impact |
|-----|----------|--------|
| ADR-001 | Express.js Framework | Core technology choice |
| ADR-002 | PostgreSQL Database | Data storage solution |
| ADR-003 | ES Modules (.mjs) | Code organization |
| ADR-004 | Modular Folder Structure | Project organization |
| ADR-005 | Centralized Error Handling | Error management |
| ADR-006 | Connection Pooling | Database performance |
| ADR-007 | Standardized API Responses | API consistency |
| ADR-008 | Manual Input Validation | Data integrity |
| ADR-009 | Normalized Database Schema | Data structure |
| ADR-010 | Permissive CORS | Frontend integration |

### Decision Principles
1. **Simplicity over complexity** - Choose solutions that are easy to understand
2. **Learning value** - Prioritize technologies that teach important concepts
3. **Scalability** - Design for future growth while meeting current needs
4. **Best practices** - Follow industry standards and conventions
5. **Maintainability** - Create code that's easy to maintain and extend

### Future Considerations
- **Authentication:** Add user authentication system
- **Authorization:** Implement role-based access control
- **Caching:** Add Redis caching for performance
- **Monitoring:** Implement application monitoring
- **Testing:** Add automated testing framework

---

## 🔄 Decision Evolution

### Potential Future Changes
1. **Add Authentication** - May require schema changes
2. **Add Caching** - May affect data consistency strategy
3. **Add Testing** - May require code structure changes
4. **Add Deployment** - May affect configuration decisions
5. **Add Monitoring** - May require additional middleware

### Decision Review Process
- Review decisions when requirements change
- Consider new technologies and best practices
- Evaluate performance and scalability needs
- Update documentation when decisions change

---

**ADR Document Version:** 1.0  
**Last Updated:** 2026-02-04  
**Total Decisions:** 10  
**Review Schedule:** As needed
