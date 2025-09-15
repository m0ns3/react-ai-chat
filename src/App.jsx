import SendIcon from "./components/Icons/SendIcon";
import { useEffect, useRef, useState } from "react";
import Message from "./components/Message";

function App() {
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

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

  // 1. Sending logic is async and calls to the API
  const handleSendMessage = async (e) => {
    e.preventDefault();
    const userMessageText = inputRef.current.value.trim();

    if (userMessageText && !isLoading) {
      const newUserMessage = {
        id: Date.now(),
        text: userMessageText,
        role: "user",
      };

      // Add user message, and activate loading
      setMessages((prevMessages) => [...prevMessages, newUserMessage]);
      setIsLoading(true);
      inputRef.current.value = "";

      // 2. Call our serverless function
      try {
        const response = await fetch("/api/gemini", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          // 3. Format and send message for Gemini API
          body: JSON.stringify({
            contents: [{ parts: [{ text: userMessageText }] }],
          }),
        });

        if (!response.ok) {
          throw new Error(`API call failed with status: ${response.status}`);
        }

        const data = await response.json();

        // 4. Extract text from API response
        const botResponseText = data.candidates[0].content.parts[0].text;

        const botMessage = {
          id: Date.now() + 1,
          role: "model",
          text: botResponseText,
        };

        setMessages((prevMessages) => [...prevMessages, botMessage]);
      } catch (error) {
        console.error("Failed to get response from bot:", error);
        const errorMessage = {
          id: Date.now() + 1,
          role: "model",
          text: "Sorry, I'm having trouble connecting. Please try again later.",
        };
        setMessages((prevMessages) => [...prevMessages, errorMessage]);
      } finally {
        // 5.  Deactivate loading state after finish
        setIsLoading(false);
      }
    }
  };

  // The useEffect that mocked responses it is not longer necessary.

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
