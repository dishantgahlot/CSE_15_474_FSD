/**
 * Experiment 8 - MongoDB CRUD Operations on studentDB.students
 *
 * Performs:
 * 1. Insert 5 student records
 * 2. Find all students older than 20
 * 3. Update a student's age using $set
 * 4. Delete one student
 *
 * Run: node exp8.js
 * Prerequisites:
 * - MongoDB running (local or Atlas)
 * - npm install mongodb
 * - Experiment-7 setup-db.js run first
 */

const { MongoClient } = require('mongodb');

// Connection URI - Update for your setup
const URI = 'mongodb://localhost:27017';  // Local
// const URI = 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority'; // Atlas

const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function runCRUDOperations() {
    const client = new MongoClient(URI);

    try {
        await client.connect();
        console.log('✅ Connected to MongoDB\n');

        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // ============================================
        // 1. INSERT 5 STUDENT RECORDS
        // ============================================
        console.log('📝 1. INSERTING 5 STUDENT RECORDS');
        console.log('─'.repeat(50));

        const students = [
            { name: 'Alice Johnson', age: 22, email: 'alice@university.edu', course: 'Computer Science', gpa: 3.8 },
            { name: 'Bob Smith', age: 19, email: 'bob@university.edu', course: 'Mathematics', gpa: 3.5 },
            { name: 'Carol Williams', age: 21, email: 'carol@university.edu', course: 'Physics', gpa: 3.9 },
            { name: 'David Brown', age: 20, email: 'david@university.edu', course: 'Chemistry', gpa: 3.6 },
            { name: 'Eva Davis', age: 23, email: 'eva@university.edu', course: 'Biology', gpa: 3.7 }
        ];

        const insertResult = await collection.insertMany(students);
        console.log(`Inserted ${insertResult.insertedCount} students`);
        console.log('Inserted IDs:', Object.values(insertResult.insertedIds));

        // Show all students after insertion
        console.log('\nAll students after insertion:');
        const allStudents = await collection.find({}).toArray();
        console.table(allStudents.map(s => ({
            _id: s._id.toString().slice(-6),
            name: s.name,
            age: s.age,
            course: s.course,
            gpa: s.gpa
        })));

        // ============================================
        // 2. FIND ALL STUDENTS OLDER THAN 20
        // ============================================
        console.log('\n🔍 2. FINDING STUDENTS OLDER THAN 20');
        console.log('─'.repeat(50));

        const olderThan20 = await collection.find({ age: { $gt: 20 } }).toArray();
        console.log(`Found ${olderThan20.length} student(s) older than 20:`);
        console.table(olderThan20.map(s => ({
            _id: s._id.toString().slice(-6),
            name: s.name,
            age: s.age,
            course: s.course
        })));

        // ============================================
        // 3. UPDATE A STUDENT'S AGE USING $set
        // ============================================
        console.log('\n✏️  3. UPDATING STUDENT AGE USING $set');
        console.log('─'.repeat(50));

        // Update Bob Smith (age 19) to age 20
        const filter = { name: 'Bob Smith' };
        const updateDoc = { $set: { age: 20, updatedAt: new Date() } };

        const updateResult = await collection.updateOne(filter, updateDoc);
        console.log(`Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`);

        // Verify update
        const updatedStudent = await collection.findOne({ name: 'Bob Smith' });
        console.log('Updated student:', {
            name: updatedStudent.name,
            age: updatedStudent.age,
            updatedAt: updatedStudent.updatedAt
        });

        // ============================================
        // 4. DELETE ONE STUDENT
        // ============================================
        console.log('\n🗑️  4. DELETING ONE STUDENT');
        console.log('─'.repeat(50));

        // Delete David Brown
        const deleteFilter = { name: 'David Brown' };
        const deleteResult = await collection.deleteOne(deleteFilter);
        console.log(`Deleted ${deleteResult.deletedCount} student(s)`);

        // Show final state
        console.log('\n📋 FINAL STATE - All Students:');
        console.log('─'.repeat(50));
        const finalStudents = await collection.find({}).toArray();
        console.table(finalStudents.map(s => ({
            _id: s._id.toString().slice(-6),
            name: s.name,
            age: s.age,
            course: s.course,
            gpa: s.gpa
        })));

        console.log('\n✅ All CRUD operations completed successfully!');

    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await client.close();
        console.log('\n🔌 Connection closed.');
    }
}

runCRUDOperations();