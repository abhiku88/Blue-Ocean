# Postman Testing Guide for NestJS Course Service

## 📥 Setup Postman

1. **Download Postman** from https://www.postman.com/downloads/
2. **Create a New Workspace** or use the default one
3. **Create a New Collection** called "NestJS Course Service"
4. **Add requests** following the steps below

---

## 🔑 Environment Variables Setup (Optional but Recommended)

1. Click **Environments** (left sidebar)
2. Click **Create New Environment**
3. Name it: `Development`
4. Add variables:

```
BASE_URL = http://localhost:3000
CATEGORY_ID = (we'll get this from first request)
SUBCATEGORY_ID = (we'll get this from second request)
COURSE_ID = (we'll get this from third request)
```

5. **Select this environment** in the top-right dropdown

Then in requests, use `{{BASE_URL}}` instead of `http://localhost:3000`

---

## ✅ Testing Order

### Step 1: Test Health Check
### Step 2: Create Category
### Step 3: Create SubCategory (using Category ID)
### Step 4: Create Course (using Category & SubCategory IDs)
### Step 5: Read Operations
### Step 6: Update Operations
### Step 7: Delete Operations
### Step 8: Test Aggregation

---

## 🧪 Detailed Test Steps

### 1️⃣ HEALTH CHECK

**Request 1: GET Health Status**

```
Method: GET
URL: http://localhost:3000/health

Headers:
(none needed)

Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "status": "ok"
}
```

---

### 2️⃣ CATEGORY OPERATIONS

#### Create Category

**Request 2: POST Create Category**

```
Method: POST
URL: http://localhost:3000/categories

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "Web Development",
  "description": "Learn web development technologies"
}
```

**Expected Response (201 Created):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0l",
  "name": "Web Development",
  "description": "Learn web development technologies",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

**✅ Copy the `_id` value and save it!** (e.g., `64a1c2b3e4f5g6h7i8j9k0l`)

---

#### Read All Categories

**Request 3: GET List Categories**

```
Method: GET
URL: http://localhost:3000/categories

Headers: (none)

Params (optional):
page = 1
limit = 10
sort = asc
search = web
```

**Expected Response (200 OK):**
```json
[
  {
    "_id": "64a1c2b3e4f5g6h7i8j9k0l",
    "name": "Web Development",
    "description": "Learn web development technologies",
    "isDeleted": false,
    "createdAt": "2025-01-14T13:55:00.000Z",
    "updatedAt": "2025-01-14T13:55:00.000Z"
  }
]
```

---

#### Read Single Category

**Request 4: GET Single Category**

```
Method: GET
URL: http://localhost:3000/categories/64a1c2b3e4f5g6h7i8j9k0l

(Replace 64a1c2b3e4f5g6h7i8j9k0l with your CATEGORY_ID)

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0l",
  "name": "Web Development",
  "description": "Learn web development technologies",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

---

#### Update Category

**Request 5: PUT Update Category**

```
Method: PUT
URL: http://localhost:3000/categories/64a1c2b3e4f5g6h7i8j9k0l

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "Advanced Web Development",
  "description": "Master web development concepts"
}
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0l",
  "name": "Advanced Web Development",
  "description": "Master web development concepts",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:00:00.000Z"
}
```

---

### 3️⃣ SUBCATEGORY OPERATIONS

#### Create SubCategory

**Request 6: POST Create SubCategory**

```
Method: POST
URL: http://localhost:3000/subcategories

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "JavaScript Basics",
  "categoryId": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Learn JavaScript fundamentals"
}
```

**⚠️ IMPORTANT:** Replace `"categoryId": "64a1c2b3e4f5g6h7i8j9k0l"` with your actual CATEGORY_ID from Step 2!

**Expected Response (201 Created):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0n",
  "name": "JavaScript Basics",
  "category": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Learn JavaScript fundamentals",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

**✅ Copy the `_id` value!** (e.g., `64a1c2b3e4f5g6h7i8j9k0n`)

---

#### Read All SubCategories

**Request 7: GET List SubCategories**

```
Method: GET
URL: http://localhost:3000/subcategories

Headers: (none)

Params (optional):
page = 1
limit = 10
search = javascript
```

**Expected Response (200 OK):**
```json
[
  {
    "_id": "64a1c2b3e4f5g6h7i8j9k0n",
    "name": "JavaScript Basics",
    "category": "64a1c2b3e4f5g6h7i8j9k0l",
    "description": "Learn JavaScript fundamentals",
    "isDeleted": false,
    "createdAt": "2025-01-14T13:55:00.000Z",
    "updatedAt": "2025-01-14T13:55:00.000Z"
  }
]
```

---

#### Read Single SubCategory

**Request 8: GET Single SubCategory**

```
Method: GET
URL: http://localhost:3000/subcategories/64a1c2b3e4f5g6h7i8j9k0n

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0n",
  "name": "JavaScript Basics",
  "category": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Learn JavaScript fundamentals",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

---

#### Update SubCategory

**Request 9: PUT Update SubCategory**

```
Method: PUT
URL: http://localhost:3000/subcategories/64a1c2b3e4f5g6h7i8j9k0n

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "Advanced JavaScript",
  "description": "Master JavaScript concepts"
}
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0n",
  "name": "Advanced JavaScript",
  "category": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Master JavaScript concepts",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:00:00.000Z"
}
```

---

### 4️⃣ COURSE OPERATIONS

#### Create Course

**Request 10: POST Create Course**

```
Method: POST
URL: http://localhost:3000/courses

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "title": "Complete JavaScript Course",
  "description": "Master JavaScript from basics to advanced",
  "duration": 40,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
  "imageUrl": "https://example.com/course.jpg"
}
```

**⚠️ IMPORTANT:** 
- Replace `"64a1c2b3e4f5g6h7i8j9k0l"` with your CATEGORY_ID
- Replace `"64a1c2b3e4f5g6h7i8j9k0n"` with your SUBCATEGORY_ID

**Expected Response (201 Created):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0o",
  "title": "Complete JavaScript Course",
  "description": "Master JavaScript from basics to advanced",
  "duration": 40,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
  "imageUrl": "https://example.com/course.jpg",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

**✅ Copy the `_id` value!** (e.g., `64a1c2b3e4f5g6h7i8j9k0o`)

---

#### Read All Courses

**Request 11: GET List Courses**

```
Method: GET
URL: http://localhost:3000/courses

Headers: (none)

Params (optional):
page = 1
limit = 10
```

**Expected Response (200 OK):**
```json
[
  {
    "_id": "64a1c2b3e4f5g6h7i8j9k0o",
    "title": "Complete JavaScript Course",
    "description": "Master JavaScript from basics to advanced",
    "duration": 40,
    "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
    "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
    "imageUrl": "https://example.com/course.jpg",
    "isDeleted": false,
    "createdAt": "2025-01-14T13:55:00.000Z",
    "updatedAt": "2025-01-14T13:55:00.000Z"
  }
]
```

---

#### Read Single Course

**Request 12: GET Single Course**

```
Method: GET
URL: http://localhost:3000/courses/64a1c2b3e4f5g6h7i8j9k0o

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0o",
  "title": "Complete JavaScript Course",
  "description": "Master JavaScript from basics to advanced",
  "duration": 40,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
  "imageUrl": "https://example.com/course.jpg",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T13:55:00.000Z"
}
```

---

#### Update Course

**Request 13: PATCH Update Course**

```
Method: PATCH
URL: http://localhost:3000/courses/64a1c2b3e4f5g6h7i8j9k0o

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "title": "Advanced JavaScript Masterclass",
  "duration": 50
}
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0o",
  "title": "Advanced JavaScript Masterclass",
  "description": "Master JavaScript from basics to advanced",
  "duration": 50,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
  "imageUrl": "https://example.com/course.jpg",
  "isDeleted": false,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:00:00.000Z"
}
```

---

### 5️⃣ DELETE OPERATIONS (Soft Delete)

#### Delete Category

**Request 14: DELETE Category**

```
Method: DELETE
URL: http://localhost:3000/categories/64a1c2b3e4f5g6h7i8j9k0l

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0l",
  "name": "Web Development",
  "description": "Learn web development technologies",
  "isDeleted": true,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:05:00.000Z"
}
```

---

#### Delete SubCategory

**Request 15: DELETE SubCategory**

```
Method: DELETE
URL: http://localhost:3000/subcategories/64a1c2b3e4f5g6h7i8j9k0n

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0n",
  "name": "JavaScript Basics",
  "category": "64a1c2b3e4f5g6h7i8j9k0l",
  "description": "Learn JavaScript fundamentals",
  "isDeleted": true,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:05:00.000Z"
}
```

---

#### Delete Course

**Request 16: DELETE Course**

```
Method: DELETE
URL: http://localhost:3000/courses/64a1c2b3e4f5g6h7i8j9k0o

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
{
  "_id": "64a1c2b3e4f5g6h7i8j9k0o",
  "title": "Complete JavaScript Course",
  "description": "Master JavaScript from basics to advanced",
  "duration": 40,
  "categories": ["64a1c2b3e4f5g6h7i8j9k0l"],
  "subcategories": ["64a1c2b3e4f5g6h7i8j9k0n"],
  "imageUrl": "https://example.com/course.jpg",
  "isDeleted": true,
  "createdAt": "2025-01-14T13:55:00.000Z",
  "updatedAt": "2025-01-14T14:05:00.000Z"
}
```

---

### 6️⃣ AGGREGATION TEST

#### Get Categories with SubCategory Count

**Request 17: GET Aggregation**

```
Method: GET
URL: http://localhost:3000/categories/aggregation/with-subcategories

Headers: (none)
Body: (empty)
```

**Expected Response (200 OK):**
```json
[
  {
    "_id": "64a1c2b3e4f5g6h7i8j9k0l",
    "name": "Web Development",
    "subCategoryCount": 3
  },
  {
    "_id": "64a1c2b3e4f5g6h7i8j9k0m",
    "name": "Mobile Development",
    "subCategoryCount": 2
  }
]
```

---

## 🔴 ERROR TESTING

### Test Validation Error

**Request: Try to create Category with short name**

```
Method: POST
URL: http://localhost:3000/categories

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "A",
  "description": "Too short"
}
```

**Expected Response (400 Bad Request):**
```json
{
  "statusCode": 400,
  "timestamp": "2025-01-14T13:55:00.000Z",
  "path": "/categories",
  "message": "name must be at least 2 characters long"
}
```

---

### Test Relationship Validation

**Request: Create SubCategory with invalid Category ID**

```
Method: POST
URL: http://localhost:3000/subcategories

Headers:
Content-Type: application/json

Body (raw JSON):
{
  "name": "Test SubCategory",
  "categoryId": "invalidid123456789012",
  "description": "Test"
}
```

**Expected Response (400 Bad Request):**
```json
{
  "statusCode": 400,
  "timestamp": "2025-01-14T13:55:00.000Z",
  "path": "/subcategories",
  "message": "Category with ID invalidid123456789012 does not exist"
}
```

---

### Test Not Found Error

**Request: Get non-existent category**

```
Method: GET
URL: http://localhost:3000/categories/nonexistentid12345678

Headers: (none)
Body: (empty)
```

**Expected Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "timestamp": "2025-01-14T13:55:00.000Z",
  "path": "/categories/nonexistentid12345678",
  "message": "Category with ID nonexistentid12345678 not found"
}
```

---

## 🎯 Quick Reference: IDs to Save

After each CREATE request, save the returned `_id`:

```
CATEGORY_ID: (from Request 2)
SUBCATEGORY_ID: (from Request 6)
COURSE_ID: (from Request 10)
```

Use these in subsequent requests by replacing the example IDs.

---

## 💡 Pro Tips

1. **Save IDs in Postman Variables:**
   - After each create request, right-click response → Copy response body
   - Extract the `_id` value
   - Set it as an environment variable

2. **Use Pre-request Scripts:**
   - In collection settings, you can add scripts to generate test data

3. **Use Tests Tab:**
   - Add tests in the "Tests" tab to validate responses
   - Example: `pm.expect(pm.response.code).to.equal(200);`

4. **Use Postman Collection:**
   - Export as JSON to share with team
   - Import and run entire test suite

---

## ✅ Testing Checklist

- [ ] Request 1: Health check (GET /health)
- [ ] Request 2: Create category
- [ ] Request 3: List categories
- [ ] Request 4: Get single category
- [ ] Request 5: Update category
- [ ] Request 6: Create subcategory
- [ ] Request 7: List subcategories
- [ ] Request 8: Get single subcategory
- [ ] Request 9: Update subcategory
- [ ] Request 10: Create course
- [ ] Request 11: List courses
- [ ] Request 12: Get single course
- [ ] Request 13: Update course
- [ ] Request 14: Delete category
- [ ] Request 15: Delete subcategory
- [ ] Request 16: Delete course
- [ ] Request 17: Aggregation query
- [ ] Test validation errors
- [ ] Test relationship validation
- [ ] Test not found errors

---

**Server:** http://localhost:3000
**Status:** ✅ Running
