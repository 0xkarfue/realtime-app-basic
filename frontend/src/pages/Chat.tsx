import { useParams } from "react-router-dom";

export default function Chat() {

    const { roomId } = useParams();

    return (
        <div className="flex flex-col items-center justify-center h-screen w-full bg-neutral-900 text-white">
            <div className="w-full max-w-md bg-neutral-800 p-4 rounded-2xl shadow-lg">
                {/* Chat Messages Area (placeholder for now) */}
                <div className="h-80 overflow-y-auto mb-4 p-2 bg-neutral-900 rounded-lg">
                    <p className="text-gray-400 text-center">No messages yet...</p>
                </div>

                {/* Input + Send */}
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition">
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
