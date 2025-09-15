import SendIcon from "./components/Icons/SendIcon";
import { useEffect, useRef, useState } from "react";
import Message from "./components/Message";

function App() {
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // 1. Add new state for loading

  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: Date.now(),
      role: "model",
      text: "Hello! How can I help you today?",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const userMessageText = inputRef.current.value.trim();

    // Prevent sending if it is loading
    if (userMessageText && !isLoading) {
      const newMessage = {
        id: Date.now(),
        text: userMessageText,
        role: "user",
      };

      setMessages([...messages, newMessage]);
      // 2. Active loading state
      setIsLoading(true);
      inputRef.current.value = "";
    }
  };

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage && lastMessage.role === "user") {
      const botResponse = {
        id: Date.now() + 1,
        role: "model",
        text: "This is a simulated response.",
      };

      setTimeout(() => {
        setMessages((prevMessages) => [...prevMessages, botResponse]);
        // 3. Set loading state to false when bot responds
        setIsLoading(false);
      }, 1200); // Increase the time to see loading state
    }
  }, [messages]);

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
              {messages.map((message) => (
                <Message message={message} key={message.id} />
              ))}
              {/* Optional: Display an indicator to show bot is writing */}
              {isLoading && (
                <Message message={{ role: "model", text: "..." }} />
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Message Input Form */}
          <div className="flex-shrink-0 p-4 bg-white border-t border-gray-200 sm:p-5 dark:bg-gray-800 dark:border-gray-700">
            <form
              onSubmit={handleSendMessage}
              className="flex items-center space-x-3"
            >
              <div className="relative flex-1">
                {/* 4. Disable input and change placeholder while it is loading */}
                <input
                  ref={inputRef}
                  type="text"
                  disabled={isLoading}
                  className="w-full h-11 rounded-full border-transparent bg-gray-100 py-2 pl-5 pr-12 text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white disabled:opacity-50"
                  placeholder={
                    isLoading
                      ? "Waiting for response..."
                      : "Type your message..."
                  }
                />
              </div>
              {/* 5. Disable button while it is loading */}
              <button
                type="submit"
                disabled={isLoading}
                aria-label="Send message"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white transition duration-300 hover:bg-indigo-600 disabled:bg-indigo-300 disabled:cursor-not-allowed"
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
