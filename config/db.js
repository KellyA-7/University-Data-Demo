const { MongoClient } = require('mongodb');

// Load environment variables
require('dotenv').config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://keviwakeup69_db_user:Txs5EgcRo7OVk4b0@university.w2w93t3.mongodb.net/UniversityDemo';
let dbConnection = null;

async function connectToDatabase () {
    if (dbConnection) {
        return dbConnection;
    }

    try {
        const client = new MongoClient(MONGODB_URI);
        await client.connect();
        console.log('Connect success.');
        
        dbConnection = client.db();
        return dbConnection;
    } catch (error) {
        console.error('Connect Fail:', error);
        throw error;
    }
}

async function closeDatabaseConnection () {
    if (dbConnection) {
        try {
            await dbConnection.close();
            console.log('Close success.');
        } catch (error) {
            console.error('Close Fail:', error);
        }
    }
}

async function getDocuments (collection_name) {
    try {
        const db = await connectToDatabase();
        const collection = db.collection(collection_name);
        const documents = await collection.find({}).toArray();
        return documents;
    } catch (error) {
        console.error('Get Documents Fail:', error);
        throw error;
    }
}

module.exports = { connectToDatabase, closeDatabaseConnection,
    getDocuments,
 };