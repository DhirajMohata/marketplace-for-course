#!/usr/bin/env node

/**
 * Test script to verify if courses are being saved to database
 */

const fetch = require('node-fetch');

const API_BASE = 'http://localhost:9000';

async function testDatabasePersistence() {
    console.log('🗄️  Testing database persistence...');

    try {
        // Login first
        console.log('1. Logging in...');
        const loginResponse = await fetch(`${API_BASE}/seller/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-publishable-api-key': 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a'
            },
            body: JSON.stringify({
                email: 'testinstructor@example.com',
                password: 'testpassword123'
            })
        });

        if (!loginResponse.ok) {
            console.error('❌ Login failed:', await loginResponse.text());
            return;
        }

        const loginData = await loginResponse.json();
        const authToken = loginData.token;
        console.log('✅ Login successful');

        // Create a course
        console.log('2. Creating a course...');
        const courseData = {
            title: 'Persistence Test Course',
            slug: 'persistence-test-course',
            description: 'A course to test database persistence',
            category: 'Development',
            level: 'Beginner',
            language: 'English',
            price: 39.99,
            status: 'draft'
        };

        const createResponse = await fetch(`${API_BASE}/seller/courses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`,
                'x-publishable-api-key': 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a'
            },
            body: JSON.stringify(courseData)
        });

        if (!createResponse.ok) {
            console.error('❌ Course creation failed:', await createResponse.text());
            return;
        }

        const createData = await createResponse.json();
        const courseId = createData.course.id;
        console.log('✅ Course created with ID:', courseId);

        // Now try to retrieve all courses to see if it was persisted
        console.log('3. Retrieving courses list...');
        const listResponse = await fetch(`${API_BASE}/seller/courses`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'x-publishable-api-key': 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a'
            }
        });

        if (!listResponse.ok) {
            console.error('❌ Course list failed:', await listResponse.text());
            return;
        }

        const listData = await listResponse.json();
        console.log('✅ Courses retrieved:', listData.count);

        // Check if our course is in the list
        const ourCourse = listData.courses.find(course => course.id === courseId);
        if (ourCourse) {
            console.log('✅ Course found in database! Persistence working.');
            console.log('Course details:', {
                id: ourCourse.id,
                title: ourCourse.title,
                price: ourCourse.price,
                status: ourCourse.status
            });
        } else {
            console.log('❌ Course not found in list. Database persistence may not be working.');
            console.log('Available courses:', listData.courses.map(c => ({ id: c.id, title: c.title })));
        }

        // Try to retrieve the specific course by ID
        console.log('4. Retrieving specific course by ID...');
        const getResponse = await fetch(`${API_BASE}/seller/courses/${courseId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'x-publishable-api-key': 'pk_197cd2096068837a9ce9efb5f610b337d330d5c16e0a965942603e528955c12a'
            }
        });

        if (getResponse.ok) {
            const getCourseData = await getResponse.json();
            console.log('✅ Individual course retrieved successfully!');
            console.log('Retrieved course:', getCourseData);
        } else {
            console.log('❌ Could not retrieve individual course:', await getResponse.text());
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testDatabasePersistence();
