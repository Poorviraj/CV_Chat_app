import React from "react";

const Message = ({ msg, username }) => {
  const isOwnMessage = msg.author === username;

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-2 rounded-xl max-w-xs ${
          isOwnMessage
            ? "bg-indigo-500 text-white rounded-br-none"
            : "bg-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        <p className="text-sm font-semibold">{msg.author}</p>
        <p>{msg.message}</p>
        <span className="text-xs opacity-75">{msg.time}</span>
      </div>
    </div>
  );
};

export default Message;
