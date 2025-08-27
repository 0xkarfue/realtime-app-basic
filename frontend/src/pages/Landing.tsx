import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {

    const [roomId, setRoomId] = useState("")

    const navigate = useNavigate();

    function createRoom(length: number = 4): string {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let result = "";
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }



    function joinRoom(roomId: string) {

        if (!roomId) {
            return "roomId pls"
        }

        // const socket = new WebSocket("ws://localhost:8080")

        // socket.onopen = () => {
        //     socket.send(JSON.stringify({
        //         "type": "join",
        //         "payload": {
        //             "roomId": roomId
        //         }
        //     }))
        // }

        navigate(`/chat/${roomId}`)

    }

    return (

        <div className="flex flex-col items-center justify-center h-screen w-full bg-neutral-900 text-white gap-6">
            <h1 className="text-3xl font-bold">💬 Chat App</h1>

            {/* Create Room */}
            <button
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition"
                onClick={() => setRoomId(createRoom())}
            >
                Create Room
            </button>

            {/* RoomId Display */}
            <h2 className="text-lg font-mono">
                {roomId ? `Room ID: ${roomId}` : "Generate roomId"}
            </h2>

            {/* Input + Join */}
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter Room ID"
                    className="px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setRoomId(e.target.value)}
                    value={roomId}
                />
                <button
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl shadow-md transition"
                    onClick={() => joinRoom(roomId)}
                >
                    Join Room
                </button>
            </div>
        </div>


        // <div className="bg-neutral-900 w-[100%] h-[100%]">
        //     <h1>Chat App</h1>
        //     <button className="bg-white" onClick={() => setRoomId(createRoom())}>Create Room</button>
        //     <h1>{roomId ? roomId : "Generate roomId"}</h1>
        //     <input type="text" placeholder="Room-Id" onChange={(e) => setRoomId(e.target.value)} />
        //     <button onClick={() => joinRoom(roomId)}>Join Room</button>
        // </div>
    )
}