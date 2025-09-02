import React, { useState, useEffect } from "react";
import Message from "./Message";

const ChatRoom = ({ socket, username, room }) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (currentMessage !== "") {
      const messageData = {
        room,
        author: username,
        message: currentMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      await socket.emit("send_message", messageData);
      setMessages((list) => [...list, messageData]);
      setCurrentMessage("");
    }
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((list) => [...list, data]);
    });
  }, [socket]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg flex flex-col">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Room: <span className="text-indigo-500">{room}</span>
      </h2>

      <div className="flex-1 overflow-y-auto mb-4 space-y-2 scrollbar-thin scrollbar-thumb-indigo-500">
        {messages.map((msg, index) => (
          <Message key={index} msg={msg} username={username} />
        ))}
      </div>

      <div className="flex">
        <input
          className="flex-1 border p-2 rounded-l-lg focus:outline-none"
          type="text"
          value={currentMessage}
          placeholder="Type a message..."
          onChange={(e) => setCurrentMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 rounded-r-lg transition"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatRoom;
