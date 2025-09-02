import InputBox from "./components/InputBox";

function App() {
  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 rounded-t-2xl text-center font-semibold">
          Travel Assistant Chatbot
        </div>

        {/* Chat Messages */}
        <div id="chat-window" className="flex-1 p-4 overflow-y-auto space-y-4">
          {/* Bot Message */}
          <div className="flex items-start space-x-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
              🤖
            </div>
            <div className="bg-gray-200 p-3 rounded-lg max-w-[75%]">
              Hello! How can I help you today?
            </div>
          </div>

          {/* User Message */}
          <div className="flex items-start justify-end space-x-2">
            <div className="bg-blue-500 text-white p-3 rounded-lg max-w-[75%]">
              Hi, can you suggest some places in France?
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center">
              👤
            </div>
          </div>
        </div>

        <InputBox />
      </div>
    </div>
  );
}

export default App;
