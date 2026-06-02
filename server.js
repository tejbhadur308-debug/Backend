const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors()); // Netlify वेबसाइट को कनेक्ट करने की अनुमति देने के लिए

const server = http.createServer(app);

// Socket.io Setup with CORS
const io = new Server(server, {
    cors: {
        origin: "*", // यहाँ बाद में अपनी Netlify वेबसाइट का URL डाल सकते हो
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('A user connected: ' + socket.id);

    socket.on('disconnect', () => {
        console.log('User disconnected: ' + socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
