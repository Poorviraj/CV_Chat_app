import React, { useState } from "react";
import io from "socket.io-client";
import RoomForm from "./components/RoomForm";
import ChatRoom from "./components/ChatRoom";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [isChatting, setIsChatting] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      {!isChatting ? (
        <RoomForm
          username={username}
          setUsername={setUsername}
          room={room}
          setRoom={setRoom}
          socket={socket}
          setIsChatting={setIsChatting}
        />
      ) : (
        <ChatRoom socket={socket} username={username} room={room} />
      )}
    </div>
  );
}

export default App;
