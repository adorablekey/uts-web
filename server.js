const WebSocket = require('ws');

const server = new WebSocket.Server({ port: 3000 });

server.on('connection', (ws) => {
    console.log('Client terhubung');

    ws.on('message', (message) => {
        console.log('Pesan:', message.toString());

        server.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });
});

console.log('Server berjalan di ws://localhost:3000');