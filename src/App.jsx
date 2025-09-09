import UserIcon from "./components/Icons/UserIcon";
import BotIcon from "./components/Icons/BotIcon";
import SendIcon from "./components/Icons/SendIcon";
import { useRef, useState } from "react";

function App() {
  const inputRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      id: Date.now(),
      role: "model",
      text: "Hello! How can I help you today?",
    },
  ]);

  // Function to handle sending a new message
  // Modify the function to update the state
  const handleSendMessage = (e) => {
    e.preventDefault();
    const userMessageText = inputRef.current.value.trim();

    if (userMessageText) {
      const newMessage = {
        id: Date.now(),
        text: userMessageText,
        sender: "user",
      };

      // Add the new message to the existing list
      setMessages([...messages, newMessage]);

      inputRef.current.value = "";
    }
  };

  return (
    <div className="font-sans bg-gray-200 dark:bg-gray-900">
      <div className="flex items-center justify-center h-screen p-2 sm:p-4">
        {/* Main Chat Window */}
        <div className="flex flex-col w-full max-w-4xl h-[95vh] overflow-hidden bg-white rounded-2xl shadow-2xl dark:bg-gray-800">
          {/* Chat Header */}
          <div className="flex-shrink-0 p-4 border-b border-gray-200 sm:p-5 dark:border-gray-700">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              React AI Chat
            </p>
          </div>

          {/* Messages Area  */}
          {/* Render messages dynamically from the state */}
          <div className="flex-1 p-4 overflow-y-auto sm:p-6">
            <div className="flex flex-col space-y-4">
              {messages.map((message) =>
                message.role === "model" ? (
                  // Bot Messages
                  <div key={message.id} className="flex items-end">
                    <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-indigo-500 flex items-center justify-center">
                      <BotIcon />
                    </div>
                    <p className="mx-3 max-w-xs lg:max-w-md p-3 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-r-lg rounded-tl-lg">
                      {message.text}
                    </p>
                  </div>
                ) : (
                  // User Messages
                  <div key={message.id} className="flex items-end justify-end">
                    <p className="mx-3 max-w-xs lg:max-w-md p-3 bg-indigo-500 text-white rounded-l-lg rounded-tr-lg">
                      {message.text}
                    </p>
                    <div className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-pink-500 text-white flex items-center justify-center">
                      <UserIcon />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Message Input Form */}
          <div className="flex-shrink-0 p-4 bg-white border-t border-gray-200 sm:p-5 dark:bg-gray-800 dark:border-gray-700">
            <form
              onSubmit={handleSendMessage}
              className="flex items-center space-x-3"
            >
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  className="w-full h-11 rounded-full border-transparent bg-gray-100 py-2 pl-5 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700"
                  placeholder="Type your message..."
                />
              </div>
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white transition duration-300 hover:bg-indigo-600"
              >
                <SendIcon />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
