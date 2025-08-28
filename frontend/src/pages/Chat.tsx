import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

export default function Chat() {

    const { roomId } = useParams();
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState("");
    const socketRef = useRef<WebSocket | null>(null);


    useEffect(() => {
        if (!roomId) {
            return
        }

        const socket = new WebSocket("ws://localhost:8080")
        socketRef.current = socket;

        socket.onopen = () => {
            socket.send(JSON.stringify({
                "type": "join",
                "payload": {
                    "roomId": roomId
                }
            }))
        }

        socket.onmessage = (event) => {
            setMessages((prev) => [...prev, event.data]);
        };

        return () => {
            socket.close();
        };


    }, [roomId])

    function sendMsg() {
        socketRef.current?.send(JSON.stringify({
            type: "chat",
            payload: {
                message: input
            }
        }))
        setInput("");
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen w-full bg-neutral-900 text-white">
            <div className="w-full max-w-md bg-neutral-800 p-4 rounded-2xl shadow-lg">
                {/* Chat Messages Area (placeholder for now) */}
                <div className="h-80 overflow-y-auto mb-4 p-2 bg-neutral-900 rounded-lg">
                    {/* <p className="text-gray-400 text-center">No messages yet...</p> */}
                    {messages.map(message => <p className="text-black font-bold bg-amber-50 m-4 p-4 rounded-2xl">{message}</p>)}

                </div>

                {/* Input + Send */}
                <div className="flex gap-2">
                    <input
                        onChange={e => setInput(e.target.value)}
                        type="text"
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button onClick={sendMsg} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition">
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
