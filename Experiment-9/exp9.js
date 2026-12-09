/**
 * Experiment 9 - REST API with Express.js and MongoDB
 *
 * Endpoints:
 * POST   /students     - Add a new student
 * GET    /students     - Retrieve all students
 * GET    /students/:id - Retrieve a student by ID
 * PUT    /students/:id - Update a student by ID
 * DELETE /students/:id - Delete a student by ID
 *
 * Run: node exp9.js
 * Prerequisites: npm install express mongodb
 * MongoDB must be running with studentDB.students collection
 */

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const PORT = 3000;

// MongoDB Connection
const URI = 'mongodb://localhost:27017';  // Local MongoDB
// const URI = 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority'; // Atlas
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

let db, studentsCollection;

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ============================================
// DATABASE CONNECTION
// ============================================
async function connectDB() {
    try {
        const client = new MongoClient(URI);
        await client.connect();
        db = client.db(DB_NAME);
        studentsCollection = db.collection(COLLECTION_NAME);
        console.log('✅ Connected to MongoDB');
        console.log(`📁 Database: ${DB_NAME}, Collection: ${COLLECTION_NAME}`);
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

// Validate student data
function validateStudent(data) {
    const errors = [];
    if (!data.name || data.name.trim() === '') {
        errors.push('Name is required');
    }
    if (!data.email || data.email.trim() === '') {
        errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Invalid email format');
    }
    if (data.age === undefined || data.age === null) {
        errors.push('Age is required');
    } else if (!Number.isInteger(data.age) || data.age < 0) {
        errors.push('Age must be a positive integer');
    }
    if (!data.course || data.course.trim() === '') {
        errors.push('Course is required');
    }
    return errors;
}

// Format student response
function formatStudent(doc) {
    return {
        id: doc._id.toString(),
        name: doc.name,
        age: doc.age,
        email: doc.email,
        course: doc.course,
        gpa: doc.gpa || null,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt
    };
}

// ============================================
// ROUTES
// ============================================

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// POST /students - Add a new student
app.post('/students', async (req, res) => {
    try {
        const errors = validateStudent(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        const student = {
            name: req.body.name.trim(),
            age: parseInt(req.body.age),
            email: req.body.email.trim().toLowerCase(),
            course: req.body.course.trim(),
            gpa: req.body.gpa ? parseFloat(req.body.gpa) : null,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await studentsCollection.insertOne(student);

        const newStudent = await studentsCollection.findOne({ _id: result.insertedId });

        res.status(201).json({
            success: true,
            message: 'Student created successfully',
            data: formatStudent(newStudent)
        });
    } catch (error) {
        console.error('POST /students error:', error);
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// GET /students - Retrieve all students
app.get('/students', async (req, res) => {
    try {
        // Optional query parameters for filtering
        const { course, minAge, maxAge, limit, skip } = req.query;

        const filter = {};
        if (course) filter.course = course;
        if (minAge || maxAge) {
            filter.age = {};
            if (minAge) filter.age.$gte = parseInt(minAge);
            if (maxAge) filter.age.$lte = parseInt(maxAge);
        }

        let query = studentsCollection.find(filter).sort({ createdAt: -1 });

        if (skip) query = query.skip(parseInt(skip));
        if (limit) query = query.limit(parseInt(limit));

        const students = await query.toArray();
        const total = await studentsCollection.countDocuments(filter);

        res.json({
            success: true,
            count: students.length,
            total,
            data: students.map(formatStudent)
        });
    } catch (error) {
        console.error('GET /students error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// GET /students/:id - Retrieve a student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format'
            });
        }

        const student = await studentsCollection.findOne({ _id: new ObjectId(id) });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.json({
            success: true,
            data: formatStudent(student)
        });
    } catch (error) {
        console.error('GET /students/:id error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// PUT /students/:id - Update a student by ID
app.put('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format'
            });
        }

        const errors = validateStudent(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        const updateData = {
            name: req.body.name.trim(),
            age: parseInt(req.body.age),
            email: req.body.email.trim().toLowerCase(),
            course: req.body.course.trim(),
            gpa: req.body.gpa ? parseFloat(req.body.gpa) : null,
            updatedAt: new Date()
        };

        const result = await studentsCollection.findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: updateData },
            { returnDocument: 'after' }
        );

        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.json({
            success: true,
            message: 'Student updated successfully',
            data: formatStudent(result)
        });
    } catch (error) {
        console.error('PUT /students/:id error:', error);
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// DELETE /students/:id - Delete a student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format'
            });
        }

        const result = await studentsCollection.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.json({
            success: true,
            message: 'Student deleted successfully',
            deletedId: id
        });
    } catch (error) {
        console.error('DELETE /students/:id error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.path} not found`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// ============================================
// START SERVER
// ============================================
async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log('\n🚀 Server running at http://localhost:' + PORT);
        console.log('\n📋 Available Endpoints:');
        console.log('  POST   /students     - Create new student');
        console.log('  GET    /students     - Get all students (query: course, minAge, maxAge, limit, skip)');
        console.log('  GET    /students/:id - Get student by ID');
        console.log('  PUT    /students/:id - Update student by ID');
        console.log('  DELETE /students/:id - Delete student by ID');
        console.log('  GET    /health       - Health check');
        console.log('\n💡 Test with curl, Postman, or Thunder Client');
    });
}

startServer();