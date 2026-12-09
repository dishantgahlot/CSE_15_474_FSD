/**
 * MongoDB Database Setup Script for Experiment 7
 *
 * This script creates the studentDB database and students collection
 * Run this after installing MongoDB and the mongodb driver:
 * npm install mongodb
 * node setup-db.js
 */

const { MongoClient } = require('mongodb');

// Connection URI - Update this for your setup
// Local MongoDB:
const LOCAL_URI = 'mongodb://localhost:27017';

// MongoDB Atlas (replace with your credentials):
// const ATLAS_URI = 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority';

const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function setupDatabase() {
    const client = new MongoClient(LOCAL_URI);

    try {
        // Connect to MongoDB
        console.log('Connecting to MongoDB...');
        await client.connect();
        console.log('Connected successfully!');

        const db = client.db(DB_NAME);

        // Create collection (explicitly)
        console.log(`Creating collection: ${COLLECTION_NAME}`);
        await db.createCollection(COLLECTION_NAME);
        console.log('Collection created!');

        // Insert a test document
        const collection = db.collection(COLLECTION_NAME);
        const testDoc = {
            name: 'Test Student',
            age: 20,
            email: 'test@example.com',
            course: 'Computer Science',
            createdAt: new Date()
        };

        const result = await collection.insertOne(testDoc);
        console.log(`Test document inserted with ID: ${result.insertedId}`);

        // Verify by finding all documents
        const students = await collection.find({}).toArray();
        console.log('\nCurrent students in collection:');
        console.table(students);

        console.log('\n✅ Database setup complete!');
        console.log(`Database: ${DB_NAME}`);
        console.log(`Collection: ${COLLECTION_NAME}`);
        console.log('\nYou can now proceed to Experiment 8 for CRUD operations.');

    } catch (error) {
        console.error('❌ Error setting up database:', error.message);

        if (error.message.includes('ECONNREFUSED')) {
            console.log('\n💡 Make sure MongoDB is running:');
            console.log('   - Local: Start MongoDB service (net start MongoDB on Windows)');
            console.log('   - Atlas: Check network access and credentials');
        }
    } finally {
        await client.close();
        console.log('\nConnection closed.');
    }
}

// Run setup
setupDatabase();