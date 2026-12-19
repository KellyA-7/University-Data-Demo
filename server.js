console.log('=== Server starting ===');

try {
    // Startup debug
    require('dotenv').config();
    console.log('Dotenv loaded successfully');

    console.log('MONGODB_URI from env:', process.env.MONGODB_URI ? 'Set (hidden)' : 'NOT SET');

    const http = require('http');
    console.log('HTTP module loaded');

    const { connectToDatabase } = require('./config/db');
    console.log('DB config loaded');

    const { handleRequest } = require('./routes');
    console.log('Routes loaded');

    const PORT = process.env.PORT || 3000;
    console.log('PORT from env:', process.env.PORT);

    // Create HTTP server
    const server = http.createServer(async (req, res) => {
        try {
            console.log(`Incoming request: ${req.method} ${req.url}`);
            const db = await connectToDatabase();
            handleRequest(req, res, db);
        } catch (error) {
            console.error('Request error:', error);
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'Internal server error' }));
        }
    });

    // Start
    server.listen(PORT, () => {
        console.log(`✅ Server is running on http://localhost:${PORT}`);
        console.log('Press Ctrl+C to stop the server');
    });

    // Shutdown
    process.on('SIGTERM', () => {
        server.close(() => {
            console.log('Server closed');
            process.exit(0);
        });
    });

    process.on('SIGINT', () => {
        server.close(() => {
            console.log('Server closed');
            process.exit(0);
        });
    });

} catch (error) {
    console.error('Startup Fatal Error:', error);
    console.error(error.stack);
    process.exit(1);
}