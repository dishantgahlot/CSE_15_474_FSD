/**
 * Experiment 9 - REST API Test Script
 *
 * Tests all CRUD endpoints of the Express + MongoDB REST API
 * Run: node test-api.js
 *
 * Make sure the server is running first: node exp9.js
 */

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
    console.log('🧪 Testing REST API Endpoints\n');
    console.log('='.repeat(60));

    let createdStudentId = null;

    // Helper function for requests
    async function request(method, path, body = null) {
        const options = {
            method,
            headers: { 'Content-Type': 'application/json' }
        };
        if (body) options.body = JSON.stringify(body);

        const response = await fetch(`${BASE_URL}${path}`, options);
        const data = await response.json();
        return { status: response.status, data };
    }

    // Test 1: Health Check
    console.log('\n1️⃣  GET /health');
    let result = await request('GET', '/health');
    console.log(`   Status: ${result.status}`);
    console.log(`   Response:`, result.data);

    // Test 2: Create a student (POST)
    console.log('\n2️⃣  POST /students - Create new student');
    const newStudent = {
        name: 'Test Student',
        age: 21,
        email: 'test@university.edu',
        course: 'Computer Science',
        gpa: 3.8
    };
    result = await request('POST', '/students', newStudent);
    console.log(`   Status: ${result.status}`);
    console.log(`   Response:`, JSON.stringify(result.data, null, 2));

    if (result.data.success && result.data.data) {
        createdStudentId = result.data.data.id;
    }

    // Test 3: Create another student
    console.log('\n3️⃣  POST /students - Create another student');
    result = await request('POST', '/students', {
        name: 'Another Student',
        age: 22,
        email: 'another@university.edu',
        course: 'Mathematics',
        gpa: 3.5
    });
    console.log(`   Status: ${result.status}`);
    console.log(`   Created ID:`, result.data.data?.id);

    // Test 4: Get all students (GET)
    console.log('\n4️⃣  GET /students - Get all students');
    result = await request('GET', '/students');
    console.log(`   Status: ${result.status}`);
    console.log(`   Count: ${result.data.count}, Total: ${result.data.total}`);
    result.data.data.forEach(s => console.log(`   - ${s.name} (${s.course}, age ${s.age})`));

    // Test 5: Get students with query filters
    console.log('\n5️⃣  GET /students?course=Computer Science&minAge=20');
    result = await request('GET', '/students?course=Computer Science&minAge=20');
    console.log(`   Status: ${result.status}`);
    console.log(`   Filtered count: ${result.data.count}`);
    result.data.data.forEach(s => console.log(`   - ${s.name} (${s.course}, age ${s.age})`));

    // Test 6: Get student by ID
    if (createdStudentId) {
        console.log('\n6️⃣  GET /students/:id - Get student by ID');
        result = await request('GET', `/students/${createdStudentId}`);
        console.log(`   Status: ${result.status}`);
        console.log(`   Student:`, result.data.data?.name);
    }

    // Test 7: Update student (PUT)
    if (createdStudentId) {
        console.log('\n7️⃣  PUT /students/:id - Update student');
        result = await request('PUT', `/students/${createdStudentId}`, {
            name: 'Updated Test Student',
            age: 22,
            email: 'updated@university.edu',
            course: 'Software Engineering',
            gpa: 3.9
        });
        console.log(`   Status: ${result.status}`);
        console.log(`   Updated:`, result.data.data?.name, `(${result.data.data?.course})`);
    }

    // Test 8: Get all students again to verify update
    console.log('\n8️⃣  GET /students - Verify update');
    result = await request('GET', '/students');
    console.log(`   Total students: ${result.data.total}`);
    result.data.data.forEach(s => console.log(`   - ${s.name} (${s.course}, age ${s.age}, gpa: ${s.gpa})`));

    // Test 9: Delete student
    if (createdStudentId) {
        console.log('\n9️⃣  DELETE /students/:id - Delete student');
        result = await request('DELETE', `/students/${createdStudentId}`);
        console.log(`   Status: ${result.status}`);
        console.log(`   Message:`, result.data.message);
    }

    // Test 10: Verify deletion
    console.log('\n🔟  GET /students - Verify deletion');
    result = await request('GET', '/students');
    console.log(`   Total students: ${result.data.total}`);
    result.data.data.forEach(s => console.log(`   - ${s.name} (${s.course})`));

    // Test error cases
    console.log('\n🧪 Testing Error Cases');

    // Invalid ID
    console.log('\n11️⃣  GET /students/invalid-id');
    result = await request('GET', '/students/invalid-id');
    console.log(`   Status: ${result.status}`);
    console.log(`   Error:`, result.data.message);

    // Not found
    console.log('\n12️⃣  GET /students/507f1f77bcf86cd799439011 (non-existent)');
    result = await request('GET', '/students/507f1f77bcf86cd799439011');
    console.log(`   Status: ${result.status}`);
    console.log(`   Error:`, result.data.message);

    // Validation error
    console.log('\n13️⃣  POST /students (missing required fields)');
    result = await request('POST', '/students', { name: 'Incomplete' });
    console.log(`   Status: ${result.status}`);
    console.log(`   Errors:`, result.data.errors);

    console.log('\n' + '='.repeat(60));
    console.log('✅ All tests completed!');
}

// Run tests
testAPI().catch(console.error);