import WebSocket, { WebSocketServer } from "ws";
import http from "http"

const server = http.createServer(function (request: any, response: any) {
    console.log((new Date()) + ' Received request for ' + request.url);
    response.writeHead(404);
    response.end();
});


server.listen(8080, function () {
    console.log((new Date()) + ' Server is listening on port 8080');
});

const wss = new WebSocketServer({ server });

interface user {
    roomId: string,
    socket: WebSocket
}

const sockets: user[] = []

wss.on("connection", (socket) => {
    console.log("user connected!")
    socket.on("message", (msg) => {
        const parsedMsg = JSON.parse(msg as unknown as string);
        if (parsedMsg.type == "join") {
            sockets.push({
                roomId: parsedMsg.payload.roomId,
                socket,
            });
        }

        if (parsedMsg.type == "chat") {
            const currentUserRoom = sockets.find((x) => (x.socket == socket))?.roomId

            sockets.forEach((element) => {
                if (element.roomId == currentUserRoom) {
                    element.socket.send(parsedMsg.payload.message)
                }
            })
        }
    })
})




// {
//     "type": "join",
//     "payload": {
//         "roomId": "string",
//     }
// }