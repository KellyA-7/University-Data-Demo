const { getDocuments: getDocuments } = require('../config/db');

// Handle all requests
async function handleRequest(req, res, db) {
    // CORS headers
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }
    // Route handle
    try {
        if (req.url === '/' && req.method === 'GET') {
            res.writeHead(200);
            res.end(JSON.stringify({ message: 'Hello Check!' }));
            
        } else if (req.url === '/health' && req.method === 'GET') {
            res.writeHead(200);
            res.end(JSON.stringify({ 
                status: 'ok', 
                timestamp: new Date().toISOString(),
                database: db ? 'connected' : 'disconnected'
            }));
            
        } else if (req.url === '/course' && req.method === 'GET') {
            const courses = await getDocuments('Course');
            res.writeHead(200);
            res.end(JSON.stringify({ 
                collection: 'Course',
                count: courses.length,
                data: courses 
            }));
            
        } else if (req.url === '/student' && req.method === 'GET') {
            const students = await getDocuments('Student');
            res.writeHead(200);
            res.end(JSON.stringify({ 
                collection: 'Student',
                count: students.length,
                data: students 
            }));
            
        } else if (req.url === '/teacher' && req.method === 'GET') {
            const teachers = await getDocuments('Teacher');
            res.writeHead(200);
            res.end(JSON.stringify({ 
                collection: 'Teacher',
                count: teachers.length,
                data: teachers 
            }));
            
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ error: 'Route not found' }));
        }
    } catch (error) {
        console.error('Route error:', error);
        res.writeHead(500);
        res.end(JSON.stringify({ 
            error: 'Internal server error',
            message: error.message 
        }));
    }
}

module.exports = { handleRequest };
