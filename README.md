# NestJS Course Service Backend API

A production-ready NestJS backend API for managing courses, categories, and subcategories with full CRUD operations, relationship validation, advanced querying, aggregation, and MongoDB transactions.

## 🎯 Project Status

✅ **COMPLETE** - All assignment requirements implemented and tested

## 📋 Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Validation Rules](#validation-rules)
- [Advanced Features](#advanced-features)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Testing](#testing)
- [Technology Stack](#technology-stack)

## ✨ Features

### Core CRUD Operations
- **Category Management**: Create, read, update, delete categories
- **SubCategory Management**: Create, read, update, delete subcategories with category relationships
- **Course Management**: Create, read, update, delete courses with multi-category and multi-subcategory support

### Relationship Rules
- ✅ SubCategory → Category: Validates category exists before creation
- ✅ Course → Categories & SubCategories: Triple validation ensuring:
  - All selected categories exist
  - All selected subcategories exist
  - All selected subcategories belong to the selected categories

### Advanced Listing Features
- **Pagination**: `?page=1&limit=10` (page-based with configurable size)
- **Sorting**: `?sort=asc|desc` (ascending/descending on name field)
- **Search**: `?search=query` (case-insensitive on name field)
- **Soft Delete Filtering**: Automatically excludes deleted records

### Aggregation & Reporting
- Category with SubCategory Count aggregation
- MongoDB aggregation pipeline with $lookup and $project stages
- Endpoint: `GET /categories/aggregation/with-subcategories`

### Data Integrity
- ✅ MongoDB Transactions for atomic operations
- ✅ Comprehensive input validation
- ✅ Global exception handling
- ✅ Proper HTTP status codes
- ✅ Soft deletes for data preservation

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- MongoDB running locally or accessible
- npm or yarn package manager

### Installation

```bash
# Clone or navigate to project directory
cd nestjs-course-service

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Seed test data (optional)
npm run seed
```

**Server will be available at**: http://localhost:3000

## 📡 API Endpoints

### Categories (6 endpoints)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/categories` | Create new category |
| GET | `/categories` | List all categories (with pagination, sort, search) |
| GET | `/categories/aggregation/with-subcategories` | Get categories with subcategory counts |
| GET | `/categories/:id` | Get single category |
| PUT | `/categories/:id` | Update category |
| DELETE | `/categories/:id` | Delete category (soft delete) |

### SubCategories (5 endpoints)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/subcategories` | Create new subcategory |
| GET | `/subcategories` | List all subcategories |
| GET | `/subcategories/:id` | Get single subcategory |
| PUT | `/subcategories/:id` | Update subcategory |
| DELETE | `/subcategories/:id` | Delete subcategory (soft delete) |

### Courses (5 endpoints)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/courses` | Create new course |
| GET | `/courses` | List all courses (with pagination) |
| GET | `/courses/:id` | Get single course |
| PATCH | `/courses/:id` | Update course |
| DELETE | `/courses/:id` | Delete course (soft delete) |

## 🗄️ Database Schema

### Category Collection
```javascript
{
  _id: ObjectId,           // MongoDB ID
  name: String,            // 2-100 characters
  description: String,     // Optional, max 500 chars
  isDeleted: Boolean,      // Default: false
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

### SubCategory Collection
```javascript
{
  _id: ObjectId,           // MongoDB ID
  name: String,            // 2-100 characters
  category: ObjectId,      // Reference to Category (required)
  description: String,     // Optional, max 500 chars
  isDeleted: Boolean,      // Default: false
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

### Course Collection
```javascript
{
  _id: ObjectId,           // MongoDB ID
  title: String,           // 3-200 characters
  description: String,     // Optional, max 1000 chars
  duration: Number,        // Hours, minimum 1
  categories: ObjectId[],  // Array of Category references
  subcategories: ObjectId[], // Array of SubCategory references
  imageUrl: String,        // Optional
  isDeleted: Boolean,      // Default: false
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

## ✅ Validation Rules

### Category DTO
```javascript
{
  name: String (required, 2-100 chars),
  description: String (optional, max 500 chars)
}
```

### SubCategory DTO
```javascript
{
  name: String (required, 2-100 chars),
  categoryId: String (required, valid MongoDB ID),
  description: String (optional, max 500 chars)
}
```

### Course DTO
```javascript
{
  title: String (required, 3-200 chars),
  description: String (optional, max 1000 chars),
  duration: Number (required, minimum 1),
  categories: String[] (required, array of valid MongoDB IDs),
  subcategories: String[] (required, array of valid MongoDB IDs),
  imageUrl: String (optional)
}
```

## 🔥 Advanced Features

### 1. MongoDB Transactions
Course creation is wrapped in a MongoDB transaction:
```
1. Start session
2. Validate all categories exist
3. Validate all subcategories exist
4. Validate subcategory-category relationships
5. Create course
6. Commit transaction (all-or-nothing)
```

### 2. Relationship Validation
- **SubCategory Creation**: Verifies parent category exists
- **Course Creation**: 
  - Checks all categories exist
  - Checks all subcategories exist
  - Ensures subcategories belong to selected categories

### 3. Soft Deletes
- Records marked as deleted but preserved in database
- Automatic filtering of deleted records in queries
- Recoverable data (can implement undelete if needed)

### 4. Pagination
```javascript
// Example: Get page 2 with 5 items per page
GET /categories?page=2&limit=5
```

### 5. Search
```javascript
// Case-insensitive search on name
GET /categories?search=web
```

### 6. Sorting
```javascript
// Ascending or descending on name field
GET /categories?sort=asc
GET /categories?sort=desc
```

## 📁 Project Structure

```
src/
├── app.module.ts                           # Root application module
├── main.ts                                 # Entry point
├── common/
│   ├── filters/
│   │   └── http-exception.filter.ts        # Global exception handling
│   ├── interceptors/
│   │   └── transform.interceptor.ts        # Response transformation
│   └── pipes/
│       └── validation.pipe.ts              # Input validation
├── config/
│   └── configuration.ts                    # Configuration management
├── database/
│   ├── database.module.ts                  # Database setup
│   └── mongoose.config.ts                  # Mongoose configuration
└── modules/
    ├── category/
    │   ├── category.controller.ts          # HTTP handlers
    │   ├── category.service.ts             # Business logic
    │   ├── category.module.ts              # Module definition
    │   ├── dto/
    │   │   ├── create-category.dto.ts      # Create validation
    │   │   └── update-category.dto.ts      # Update validation
    │   └── schemas/
    │       └── category.schema.ts          # Database schema
    ├── subcategory/                        # Similar structure to category
    └── course/                             # Similar structure to category

Configuration Files:
├── nest-cli.json                           # NestJS CLI config
├── package.json                            # Dependencies
├── tsconfig.json                           # TypeScript config
└── .env (implicit)                         # Environment variables
```

## 📚 Documentation

Comprehensive documentation files included:

1. **API_DOCUMENTATION.md** - Complete API reference with examples
2. **IMPLEMENTATION_SUMMARY.md** - Feature checklist and code examples
3. **PROJECT_COMPLETION_REPORT.md** - Full project status and deliverables
4. **FEATURE_CHECKLIST.md** - Detailed feature implementation checklist
5. **QUICK_TESTING_GUIDE.md** - Step-by-step testing guide

## 🧪 Testing

### Tested Endpoints
- ✅ All CRUD operations (Create, Read, Update, Delete)
- ✅ Pagination with various page sizes
- ✅ Search functionality (case-insensitive)
- ✅ Sorting (ascending/descending)
- ✅ Soft delete filtering
- ✅ Relationship validation
- ✅ Aggregation endpoint
- ✅ Error handling

### Sample Test Data
The database is seeded with:
- **4 Categories**: Web Development, Mobile Development, Data Science, Cloud Computing
- **8 SubCategories**: Properly distributed across categories
- **10 Courses**: With valid relationships

### Running Tests
```bash
# Start development server
npm start

# Test endpoints using browser or API client
curl http://localhost:3000/categories
curl http://localhost:3000/categories/aggregation/with-subcategories
curl http://localhost:3000/courses?page=1&limit=5
```

## 🛠️ Technology Stack

- **Framework**: NestJS v9.4.3
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose v6.13.8
- **Validation**: class-validator & class-transformer
- **Configuration**: @nestjs/config
- **Runtime**: Node.js
- **Port**: 3000

## 📝 Example Requests

### Create Category
```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Frontend Development",
    "description": "Learn modern frontend technologies"
  }'
```

### List Categories with Pagination
```bash
curl "http://localhost:3000/categories?page=1&limit=10&sort=asc"
```

### Get Category with SubCategory Count
```bash
curl http://localhost:3000/categories/aggregation/with-subcategories
```

### Search Categories
```bash
curl "http://localhost:3000/categories?search=development"
```

## 🔒 Error Handling

Consistent error response format:
```javascript
{
  statusCode: 400,
  timestamp: "2025-01-14T13:55:00.000Z",
  path: "/categories",
  message: "Descriptive error message"
}
```

HTTP Status Codes:
- **200**: OK
- **201**: Created
- **400**: Bad Request (validation errors)
- **404**: Not Found
- **500**: Internal Server Error

## 📖 Summary

This NestJS Course Service backend provides a complete, production-ready API with:
- ✅ Full CRUD operations on three related entities
- ✅ Comprehensive input validation with clear error messages
- ✅ Advanced relationship constraints and validation
- ✅ Pagination, sorting, filtering, and search capabilities
- ✅ Aggregation support for reporting
- ✅ MongoDB transaction support for data consistency
- ✅ Soft delete functionality for data preservation
- ✅ Global exception handling with proper HTTP status codes
- ✅ Complete documentation and testing guidance

**Status**: Ready for production or integration with frontend applications.

---

For more details, see the comprehensive documentation files included in the project.
- MongoDB transactions for multi-document operations.

## Installation

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Set up your `.env` file based on the `.env.example` provided.
4. Run the application using `npm run start`.

## Testing

End-to-end tests are included in the `test` directory to ensure that the APIs function as expected.

## License

This project is licensed under the MIT License.#   B l u e - O c e a n  
 #   B l u e - O c e a n  
 #   B l u e - O c e a n  
 #   B l u e - O c e a n  
 