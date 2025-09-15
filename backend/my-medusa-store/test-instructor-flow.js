#!/usr/bin/env node

/**
 * Manual test script to verify instructor flow works
 * This tests: Register → Login → Create Course → List Courses
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:9000';
const TEST_INSTRUCTOR = {
    email: 'test.instructor@example.com',
    password: 'testpassword123',
    first_name: 'Test',
    last_name: 'Instructor',
    bio: 'Test instructor for course marketplace'
};

const TEST_COURSE = {
    title: 'Introduction to Node.js',
    description: 'Learn the fundamentals of Node.js development',
    category: 'Programming',
    difficulty: 'beginner',
    price: 99.99,
    duration: 120,
    language: 'English',
    what_you_will_learn: [
        'Node.js fundamentals',
        'Express.js framework',
        'Database integration',
        'API development'
    ]
};

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function testInstructorFlow() {
    console.log('🚀 Testing Instructor Flow...\n');

    try {
        // Test 1: Register Instructor
        console.log('📝 Step 1: Registering instructor...');
        const registerResponse = await axios.post(`${BASE_URL}/seller/auth/register`, TEST_INSTRUCTOR)
            .catch(error => {
                if (error.response?.status === 400 && error.response?.data?.message?.includes('already exists')) {
                    console.log('ℹ️  Instructor already exists, skipping registration');
                    return null;
                }
                throw error;
            });

        if (registerResponse) {
            console.log('✅ Registration successful!');
            console.log('   Token:', registerResponse.data.token?.substring(0, 20) + '...');
            console.log('   Instructor ID:', registerResponse.data.instructor?.id);
        }

        // Test 2: Login Instructor
        console.log('\n🔑 Step 2: Logging in instructor...');
        const loginResponse = await axios.post(`${BASE_URL}/seller/auth/login`, {
            email: TEST_INSTRUCTOR.email,
            password: TEST_INSTRUCTOR.password
        });

        console.log('✅ Login successful!');
        console.log('   Token:', loginResponse.data.token?.substring(0, 20) + '...');

        const authToken = loginResponse.data.token;
        const authHeaders = {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
        };

        // Test 3: Create Course
        console.log('\n📚 Step 3: Creating course...');
        const createCourseResponse = await axios.post(
            `${BASE_URL}/seller/courses`,
            TEST_COURSE,
            { headers: authHeaders }
        );

        console.log('✅ Course created successfully!');
        console.log('   Course ID:', createCourseResponse.data.course?.id);
        console.log('   Title:', createCourseResponse.data.course?.title);

        // Test 4: List Instructor's Courses
        console.log('\n📋 Step 4: Listing instructor courses...');
        const listCoursesResponse = await axios.get(
            `${BASE_URL}/seller/courses`,
            { headers: authHeaders }
        );

        console.log('✅ Courses retrieved successfully!');
        console.log('   Total courses:', listCoursesResponse.data.count);
        console.log('   Courses:', listCoursesResponse.data.courses?.map(c => ({
            id: c.id,
            title: c.title,
            status: c.status
        })));

        // Test 5: Get Instructor Profile
        console.log('\n👤 Step 5: Getting instructor profile...');
        const profileResponse = await axios.get(
            `${BASE_URL}/seller/me/profile`,
            { headers: authHeaders }
        );

        console.log('✅ Profile retrieved successfully!');
        console.log('   Name:', profileResponse.data.first_name, profileResponse.data.last_name);
        console.log('   Email:', profileResponse.data.email);

        console.log('\n🎉 All tests passed! The instructor flow is working correctly.\n');

        // Summary
        console.log('📊 Test Summary:');
        console.log('   ✅ Instructor Registration');
        console.log('   ✅ Instructor Login');
        console.log('   ✅ Course Creation');
        console.log('   ✅ Course Listing');
        console.log('   ✅ Profile Retrieval');

        return true;

    } catch (error) {
        console.error('\n❌ Test failed!');

        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Message:', error.response.data?.message || error.response.data?.error);
            console.error('   Data:', JSON.stringify(error.response.data, null, 2));
        } else if (error.request) {
            console.error('   Network error: Could not connect to server');
            console.error('   Make sure the backend server is running on', BASE_URL);
        } else {
            console.error('   Error:', error.message);
        }

        return false;
    }
}

async function waitForServer() {
    console.log('⏳ Waiting for server to start...');

    for (let i = 0; i < 30; i++) {
        try {
            await axios.get(`${BASE_URL}/store/products`);
            console.log('✅ Server is ready!');
            return true;
        } catch (error) {
            if (i === 29) {
                console.error('❌ Server did not start within 30 seconds');
                return false;
            }
            process.stdout.write('.');
            await sleep(1000);
        }
    }
}

// Main execution
async function main() {
    const serverReady = await waitForServer();
    if (!serverReady) {
        process.exit(1);
    }

    const success = await testInstructorFlow();
    process.exit(success ? 0 : 1);
}

if (require.main === module) {
    main();
}

module.exports = { testInstructorFlow };
