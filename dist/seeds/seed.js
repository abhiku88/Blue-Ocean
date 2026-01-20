"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const mongodb_1 = require("mongodb");
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/nestjs-course-service';
async function seed() {
    const client = new mongodb_1.MongoClient(MONGO_URI);
    try {
        // Connect to MongoDB
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db('nestjs-course-service');
        // Drop existing collections
        try {
            await db.collection('categories').deleteMany({});
            await db.collection('subcategories').deleteMany({});
            await db.collection('courses').deleteMany({});
            console.log('Dropped existing collections');
        }
        catch (error) {
            console.log('Collections did not exist, creating new ones');
        }
        // Insert categories
        const categoriesResult = await db.collection('categories').insertMany([
            {
                name: 'Programming',
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Web Development',
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Mobile Development',
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Data Science',
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
        console.log(`Inserted ${categoriesResult.insertedCount} categories`);
        const categoryIds = Object.values(categoriesResult.insertedIds);
        // Insert subcategories
        const subcategoriesResult = await db.collection('subcategories').insertMany([
            {
                name: 'JavaScript',
                category: categoryIds[0],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Python',
                category: categoryIds[0],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'React',
                category: categoryIds[1],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Node.js',
                category: categoryIds[1],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'React Native',
                category: categoryIds[2],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Flutter',
                category: categoryIds[2],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Machine Learning',
                category: categoryIds[3],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                name: 'Data Analysis',
                category: categoryIds[3],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
        console.log(`Inserted ${subcategoriesResult.insertedCount} subcategories`);
        const subcategoryIds = Object.values(subcategoriesResult.insertedIds);
        // Insert courses
        const coursesResult = await db.collection('courses').insertMany([
            {
                title: 'JavaScript Basics',
                description: 'Learn the fundamentals of JavaScript programming',
                duration: 40,
                categories: [categoryIds[0]],
                subcategories: [subcategoryIds[0]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Advanced JavaScript',
                description: 'Master advanced JavaScript concepts and patterns',
                duration: 60,
                categories: [categoryIds[0]],
                subcategories: [subcategoryIds[0]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Python for Beginners',
                description: 'Complete guide to Python programming for beginners',
                duration: 50,
                categories: [categoryIds[0]],
                subcategories: [subcategoryIds[1]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'React Fundamentals',
                description: 'Learn React from scratch and build modern web applications',
                duration: 70,
                categories: [categoryIds[1]],
                subcategories: [subcategoryIds[2]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Node.js & Express',
                description: 'Build scalable backend applications with Node.js and Express',
                duration: 80,
                categories: [categoryIds[1]],
                subcategories: [subcategoryIds[3]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'React Native Development',
                description: 'Build mobile applications using React Native',
                duration: 75,
                categories: [categoryIds[2]],
                subcategories: [subcategoryIds[4]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Flutter Masterclass',
                description: 'Complete Flutter course to build beautiful mobile apps',
                duration: 90,
                categories: [categoryIds[2]],
                subcategories: [subcategoryIds[5]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Machine Learning with Python',
                description: 'Introduction to Machine Learning algorithms and implementation',
                duration: 100,
                categories: [categoryIds[3]],
                subcategories: [subcategoryIds[6]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Data Analysis with Pandas',
                description: 'Learn data manipulation and analysis using Pandas',
                duration: 55,
                categories: [categoryIds[3]],
                subcategories: [subcategoryIds[7]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                title: 'Full Stack Web Development',
                description: 'Complete full stack development course with React and Node.js',
                duration: 150,
                categories: [categoryIds[0], categoryIds[1]],
                subcategories: [subcategoryIds[0], subcategoryIds[2], subcategoryIds[3]],
                isDeleted: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
        console.log(`Inserted ${coursesResult.insertedCount} courses`);
        console.log('\n✅ Seed data inserted successfully!');
        console.log(`Categories: ${categoryIds.length}`);
        console.log(`Subcategories: ${subcategoryIds.length}`);
        console.log(`Courses: ${coursesResult.insertedCount}`);
        await client.close();
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seed();
