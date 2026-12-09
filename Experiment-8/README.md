# Experiment 8 – MongoDB CRUD Operations

## Aim

To perform CRUD (Create, Read, Update, Delete) operations on the `studentDB.students` collection.

## Objective

To understand MongoDB query operations including insertion, querying with conditions, updating with `$set`, and deletion.

## Prerequisites

1. MongoDB installed and running (see Experiment-7)
2. `studentDB` database and `students` collection created (run Experiment-7/setup-db.js)
3. MongoDB Node.js driver installed: `npm install mongodb`

## Files

* `exp8.js` – Main script performing all CRUD operations

## Operations Performed

### 1. Insert 5 Student Records
```javascript
db.students.insertMany([
    { name: 'Alice Johnson', age: 22, email: 'alice@university.edu', course: 'Computer Science', gpa: 3.8 },
    { name: 'Bob Smith', age: 19, email: 'bob@university.edu', course: 'Mathematics', gpa: 3.5 },
    { name: 'Carol Williams', age: 21, email: 'carol@university.edu', course: 'Physics', gpa: 3.9 },
    { name: 'David Brown', age: 20, email: 'david@university.edu', course: 'Chemistry', gpa: 3.6 },
    { name: 'Eva Davis', age: 23, email: 'eva@university.edu', course: 'Biology', gpa: 3.7 }
])
```

### 2. Find All Students Older Than 20
```javascript
db.students.find({ age: { $gt: 20 } })
```
Uses the `$gt` (greater than) operator.

### 3. Update a Student's Age Using `$set`
```javascript
db.students.updateOne(
    { name: 'Bob Smith' },
    { $set: { age: 20, updatedAt: new Date() } }
)
```
The `$set` operator updates specific fields without replacing the entire document.

### 4. Delete One Student
```javascript
db.students.deleteOne({ name: 'David Brown' })
```

## How to Run

From the project root directory:

```bash
# Install MongoDB driver
npm install mongodb

# Run the experiment
node Experiment-8/exp8.js
```

## Expected Output

The script will display:
1. Confirmation of 5 inserted students with their IDs
2. List of students older than 20 (Alice, Carol, Eva)
3. Update confirmation for Bob Smith (age 19 → 20)
4. Deletion confirmation for David Brown
5. Final table of remaining 4 students

## MongoDB Operators Used

| Operator | Description | Example |
|----------|-------------|---------|
| `$gt` | Greater than | `{ age: { $gt: 20 } }` |
| `$set` | Set field value | `{ $set: { age: 20 } }` |
| `insertMany` | Insert multiple docs | `insertMany([...])` |
| `updateOne` | Update single doc | `updateOne(filter, update)` |
| `deleteOne` | Delete single doc | `deleteOne(filter)` |

## Learning Outcome

This experiment demonstrates:
- Basic MongoDB CRUD operations using Node.js driver
- Query operators (`$gt`, `$set`)
- Async/await pattern for database operations
- Error handling and connection management