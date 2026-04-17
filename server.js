const express = require('express');
const http = require('http');
const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server);

app.use(express.static(__dirname)); 

io.on('connection', (socket) => {
    console.log('Մեկը միացավ. ID: ' + socket.id);
});

// Փոխված մասը այստեղ է.
const PORT = process.env.PORT || 3000; 
server.listen(PORT, () => {
    console.log(`Սերվերը պատրաստ է: Հասցե՝ ${PORT}`);
});