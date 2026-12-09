# Experiment 9 – REST API with Express.js and MongoDB

## Aim

To create a RESTful API using Express.js and MongoDB for managing student records with full CRUD operations.

## Objective

To understand how to build a REST API with Express.js that connects to MongoDB and implements standard HTTP methods for resource manipulation.

## Technologies Used

* Node.js
* Express.js
* MongoDB (via mongodb driver)
* REST API principles

## Project Structure

```
Experiment-9/
├── exp9.js       # Main REST API server
├── test-api.js   # Test script for all endpoints
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/students` | Create a new student |
| `GET` | `/students` | Retrieve all students (with optional filters) |
| `GET` | `/students/:id` | Retrieve a single student by ID |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |
| `GET` | `/health` | Health check endpoint |

## Request/Response Format

### POST /students - Create Student

**Request Body:**
```json
{
    "name": "John Doe",
    "age": 21,
    "email": "john@university.edu",
    "course": "Computer Science",
    "gpa": 3.8
}
```

**Response (201 Created):**
```json
{
    "success": true,
    "message": "Student created successfully",
    "data": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "age": 21,
        "email": "john@university.edu",
        "course": "Computer Science",
        "gpa": 3.8,
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    }
}
```

### GET /students - List Students

**Query Parameters:**
- `course` - Filter by course name
- `minAge` - Minimum age filter
- `maxAge` - Maximum age filter
- `limit` - Limit number of results
- `skip` - Skip results (for pagination)

**Example:** `GET /students?course=Computer Science&minAge=20&limit=10`

**Response (200 OK):**
```json
{
    "success": true,
    "count": 2,
    "total": 5,
    "data": [...]
}
```

### GET /students/:id - Get Single Student

**Response (200 OK):**
```json
{
    "success": true,
    "data": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "age": 21,
        "email": "john@university.edu",
        "course": "Computer Science",
        "gpa": 3.8,
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
    }
}
```

### PUT /students/:id - Update Student

**Request Body:** (All fields required)
```json
{
    "name": "John Doe Updated",
    "age": 22,
    "email": "john.updated@university.edu",
    "course": "Software Engineering",
    "gpa": 3.9
}
```

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Student updated successfully",
    "data": {...}
}
```

### DELETE /students/:id - Delete Student

**Response (200 OK):**
```json
{
    "success": true,
    "message": "Student deleted successfully",
    "deletedId": "507f1f77bcf86cd799439011"
}
```

## Error Responses

| Status | Description |
|--------|-------------|
| 400 | Bad Request (invalid ID, validation error) |
| 404 | Not Found (student doesn't exist) |
| 409 | Conflict (duplicate email) |
| 500 | Internal Server Error |

## How to Run

From the project root directory:

```bash
# Install dependencies
npm install express mongodb

# Start the server
node Experiment-9/exp9.js
```

Server runs at: `http://localhost:3000`

## Testing

### Option 1: Automated Test Script
```bash
# In a separate terminal, with server running:
node Experiment-9/test-api.js
```

### Option 2: Manual Testing with curl

```bash
# Health check
curl http://localhost:3000/health

# Create student
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","age":20,"email":"jane@university.edu","course":"Physics","gpa":3.7}'

# Get all students
curl http://localhost:3000/students

# Get with filters
curl "http://localhost:3000/students?course=Physics&minAge=20"

# Get by ID
curl http://localhost:3000/students/<ID>

# Update student
curl -X PUT http://localhost:3000/students/<ID> \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","age":21,"email":"jane@university.edu","course":"Astrophysics","gpa":3.8}'

# Delete student
curl -X DELETE http://localhost:3000/students/<ID>
```

### Option 3: Postman/Thunder Client/Insomnia

Import the endpoints and test interactively.

## Validation Rules

- **name**: Required, non-empty string
- **email**: Required, valid email format, unique
- **age**: Required, positive integer
- **course**: Required, non-empty string
- **gpa**: Optional, number (0-4.0)

## Learning Outcomes

This experiment demonstrates:
- Building RESTful APIs with Express.js
- MongoDB integration with Node.js driver
- Request validation and error handling
- Query parameters for filtering and pagination
- Proper HTTP status codes
- ObjectId handling for MongoDB documents
- Async/await for database operations