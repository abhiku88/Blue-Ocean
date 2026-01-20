# NestJS Course Service API Documentation

## Overview
This is a comprehensive NestJS backend API for managing courses, categories, and subcategories with full CRUD operations, validation, relationship constraints, and aggregation features.

## Features Implemented

### 1. CRUD Operations
All three modules (Category, SubCategory, Course) support full CRUD operations:
- **CREATE** (POST): Create new resources
- **READ** (GET): Fetch all resources or a specific resource
- **UPDATE** (PUT/PATCH): Update existing resources
- **DELETE**: Soft delete resources (mark as deleted)

### 2. Relationship Rules
- **SubCategory → Category**: Each subcategory must belong to a valid category. The service validates this before creation.
- **Course → Categories & SubCategories**: 
  - All selected categories must exist
  - All selected subcategories must exist
  - All selected subcategories must belong to the selected categories

### 3. Listing Features
All endpoints support:
- **Pagination**: `?page=1&limit=10` (page-based pagination)
- **Sorting**: `?sort=asc|desc` (sort by name)
- **Search**: `?search=query` (case-insensitive search in name field)
- **Soft Delete Filtering**: Automatically filters out deleted records (`isDeleted: false`)

### 4. Aggregation
- **Category with SubCategory Counts**: 
  - Endpoint: `GET /categories/aggregation/with-subcategories`
  - Returns: List of categories with their associated subcategory counts

### 5. Data Validation
All DTOs include validation decorators for:
- Type checking (string, number, array, etc.)
- Length constraints (min/max length)
- MongoDB ID validation
- Array constraints (minimum size, element validation)
- Custom error messages

### 6. MongoDB Transactions
- **Course Creation** is wrapped in a MongoDB session with transaction support
- Validation failures trigger automatic transaction rollback
- Ensures atomic operations for complex multi-step creations

### 7. Error Handling
- Global exception filter for consistent error responses
- Proper HTTP status codes:
  - 200: Success
  - 201: Created
  - 400: Bad Request (validation errors, relationship violations)
  - 404: Not Found
  - 500: Internal Server Error

## API Endpoints

### Categories

#### Create Category
```
POST /categories
Content-Type: application/json

{
  "name": "Web Development",
  "description": "Learn web development technologies"
}
```

#### List Categories
```
GET /categories?page=1&limit=10&sort=asc&search=web
```

#### Get Category Aggregation
```
GET /categories/aggregation/with-subcategories
```

#### Get Single Category
```
GET /categories/:id
```

#### Update Category
```
PUT /categories/:id
Content-Type: application/json

{
  "name": "Advanced Web Development",
  "description": "Updated description"
}
```

#### Delete Category (Soft Delete)
```
DELETE /categories/:id
```

### SubCategories

#### Create SubCategory
```
POST /subcategories
Content-Type: application/json

{
  "name": "JavaScript Basics",
  "categoryId": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Learn JavaScript fundamentals"
}
```

#### List SubCategories
```
GET /subcategories?page=1&limit=10&sort=asc&search=javascript
```

#### Get Single SubCategory
```
GET /subcategories/:id
```

#### Update SubCategory
```
PUT /subcategories/:id
Content-Type: application/json

{
  "name": "Advanced JavaScript",
  "categoryId": "64a1c2b3e4f5g6h7i8j9k0l"
}
```

#### Delete SubCategory (Soft Delete)
```
DELETE /subcategories/:id
```

### Courses

#### Create Course
```
POST /courses
Content-Type: application/json

{
  "title": "Complete JavaScript Course",
  "description": "Master JavaScript from basics to advanced",
  "duration": 40,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k1l"],
  "imageUrl": "https://example.com/course.jpg"
}
```

#### List Courses
```
GET /courses?page=1&limit=10
```

#### Get Single Course
```
GET /courses/:id
```

#### Update Course
```
PATCH /courses/:id
Content-Type: application/json

{
  "title": "Advanced JavaScript Course",
  "duration": 50
}
```

#### Delete Course (Soft Delete)
```
DELETE /courses/:id
```

## Validation Rules

### Category DTO
- `name`: String, 2-100 characters, required
- `description`: String, max 500 characters, optional

### SubCategory DTO
- `name`: String, 2-100 characters, required
- `categoryId`: Valid MongoDB ID, required
- `description`: String, max 500 characters, optional

### Course DTO
- `title`: String, 3-200 characters, required
- `description`: String, max 1000 characters, optional
- `duration`: Number, minimum 1 hour, required
- `categories`: Array of valid MongoDB IDs, minimum 1 required
- `subcategories`: Array of valid MongoDB IDs, minimum 1 required
- `imageUrl`: String, optional

## Code Quality Standards

### DTOs (Data Transfer Objects)
- All inputs are validated using class-validator decorators
- Custom error messages for each validation rule
- Relationship constraints enforced at service level

### Mongoose Schemas
- Explicit type annotations for all properties
- Soft delete support (`isDeleted` field with default false)
- Proper relationship modeling with references
- Timestamps (createdAt, updatedAt) automatically managed

### Services
- Transaction support for complex operations
- Comprehensive relationship validation
- Proper error handling with meaningful messages
- Pagination and filtering support

### Controllers
- Async/await patterns throughout
- Try-catch error handling
- Generic query parameter support
- Proper HTTP method usage (POST, GET, PUT, PATCH, DELETE)

## Database Schema

### Category Schema
```typescript
{
  _id: ObjectId,
  name: String (required),
  description: String,
  isDeleted: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### SubCategory Schema
```typescript
{
  _id: ObjectId,
  name: String (required),
  category: ObjectId (required, references Category),
  description: String,
  isDeleted: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Course Schema
```typescript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  duration: Number (required),
  categories: ObjectId[] (required, references Category),
  subcategories: ObjectId[] (required, references SubCategory),
  imageUrl: String,
  isDeleted: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Running the Application

### Start Development Server
```bash
npm install
npm start
```

### Build Production
```bash
npm run build
```

### Seed Database with Test Data
```bash
npm run seed
```

## Technology Stack
- **Framework**: NestJS v9.4.3
- **Database**: MongoDB with Mongoose v6.13.8
- **Validation**: class-validator, class-transformer
- **Environment**: Node.js
- **Configuration**: @nestjs/config

## Testing
All endpoints have been tested with:
- Valid data creation
- Relationship constraint validation
- Soft delete filtering
- Pagination and search functionality
- Aggregation endpoint
- Error handling with proper HTTP status codes

## Notes
- All deletes are soft deletes (mark as deleted, not removed from database)
- Search is case-insensitive and searches the name field
- Pagination uses 1-based page numbers
- MongoDB transactions ensure atomicity for course creation with validations
- All responses include proper HTTP status codes and error messages
