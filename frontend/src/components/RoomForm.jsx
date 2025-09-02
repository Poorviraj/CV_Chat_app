import React from "react";

const RoomForm = ({ username, setUsername, room, setRoom, socket, setIsChatting }) => {
  const joinRoom = () => {
    if (username !== "" && room !== "") {
      socket.emit("join_room", room);
      setIsChatting(true);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-96 text-center">
      <h1 className="text-2xl font-bold mb-4 text-gray-700">ChatIn 💬</h1>
      <input
        className="w-full p-2 border rounded mb-3"
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded mb-3"
        type="text"
        placeholder="Enter room ID"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />
      <button
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white p-2 rounded-xl transition"
        onClick={joinRoom}
      >
        Join Room 🚀
      </button>
    </div>
  );
};

export default RoomForm;
